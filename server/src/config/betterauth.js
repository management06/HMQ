import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import { Staff } from "../modules/staff/staff.model.js";
import env from "./env.js";
import { createAuthEndpoint, APIError } from "better-auth/api";
import { z } from "zod";
import { sendEmail } from "../utils/email.js";

const client = new MongoClient(env.MONGO_URI);
await client.connect();

const db = client.db();

export const auth = betterAuth({
  appName: "HMQ",

  baseURL: env.BETTER_AUTH_URL,
  basePath: "/api/auth",

  secret: env.BETTER_AUTH_SECRET,

  trustedOrigins: ["http://localhost:5173"],

  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: false, // Disable built-in to use custom sign-in with IP tracking
    disableSignUp: true, // Disable regular signup - only admins can create accounts
    minPasswordLength: 8,
    autoSignIn: true,
    requireEmailVerification: true, // Enable email verification for admin
    sendResetPassword: async ({ user, url, token }, request) => {
      console.log(
        `requireEmailVerification URL for ${user.email}: ${url}, token: ${token}  , request info: ${request?.headers.get("user-agent")}  , IP: ${request?.headers.get("x-forwarded-for")}, Time: ${new Date().toISOString()}`,
      );
      // await sendEmail({
      //   to: user.email,
      //   subject: "Reset your password",
      //   text: `Click the link to reset your password: ${url}`,
      //   html: `<p>Click <a href="${url}">here</a> to reset your password.</p>`,
      // });
    },
  },

  emailVerification: {
    sendVerificationEmail: async ({ user, url, token }, request) => {
      // Modify URL to redirect to client instead of server
      const clientUrl = new URL(url);
      clientUrl.protocol = "http:";
      clientUrl.host = "localhost:5173"; // Client port
      clientUrl.pathname = "/"; // Client root

      console.log(
        `Verification URL for ${user.email}: ${clientUrl}, token: ${token}  , request info: ${request?.headers.get("user-agent")}  , IP: ${request?.headers.get("x-forwarded-for")}, Time: ${new Date().toISOString()}`,
      );
      // await sendEmail({
      //   to: user.email,
      //   subject: "Verify your email address",
      //   text: `Click the link to verify your email: ${clientUrl}`,
      //   html: `<p>Click <a href="${clientUrl}">here</a> to verify your email.</p>`,
      // });
    },
  },

  session: {
    expiresIn: 60 * 60 * 24 * 365, // 1 year for staff no auto-logout
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  user: {
    additionalFields: {
      role: {
        type: ["admin", "staff"],
        defaultValue: "admin",
        input: false,
      },
      restaurantId: { type: "string" },
      branchId: { type: "string" },
    },
  },

  hooks: {
    async onSignUp({ user }) {
      if (user.role === "admin") {
        const { User } = await import("../modules/users/user.model.js");
        await User.create({
          name: user.name,
          email: user.email,
          restaurantId: null, // Set later when creating restaurant
          isActive: true,
        });
      }
    },
  },

  plugins: [
    admin({
      adminRoles: ["admin"],
    }),
    {
      id: "auth",
      endpoints: {
        signIn: createAuthEndpoint(
          "/sign-in",
          {
            method: "POST",
            body: z.object({
              email: z.string().email(),
              password: z.string(),
            }),
          },
          async (ctx) => {
            const { email, password } = ctx.body;

            const user =
              await ctx.context.internalAdapter.findUserByEmail(email);
            if (!user) {
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials",
              });
            }

            const isValid = await ctx.context.password.verify(
              password,
              user.password,
            );
            if (!isValid) {
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials",
              });
            }

            // Create session with IP address
            const session = await ctx.context.internalAdapter.createSession({
              userId: user.id,
              attributes: {
                ipAddress:
                  ctx.request?.headers.get("x-forwarded-for") ||
                  ctx.request?.headers.get("x-real-ip") ||
                  "unknown",
                userAgent: ctx.request?.headers.get("user-agent") || "unknown",
              },
            });

            // Set session cookie
            ctx.setCookies(
              ctx.context.authCookies.sessionToken.name,
              session.session.token,
              {
                ...ctx.context.authCookies.sessionToken.options,
                maxAge: ctx.context.session.expiresIn,
              },
            );

            return ctx.json({ session });
          },
        ),
      },
    },
    {
      id: "admin",
      endpoints: {
        createInitialAdmin: createAuthEndpoint(
          "/create-initial-admin",
          {
            method: "POST",
            body: z.object({
              name: z.string(),
              email: z.string().email(),
              password: z.string().min(8),
            }),
          },
          async (ctx) => {
            const { name, email, password } = ctx.body;

            // Check if any admin already exists
            const existingAdmin =
              await ctx.context.internalAdapter.findUserByEmail(email);
            if (existingAdmin) {
              throw new APIError("BAD_REQUEST", {
                message: "Admin account already exists",
              });
            }

            // Create the admin user
            const user = await ctx.context.internalAdapter.createUser({
              name,
              email,
              role: "admin",
              emailVerified: false, // Will be verified via email
            });

            // Set password
            await ctx.context.password.hash(password);
            await ctx.context.internalAdapter.updateUser(user.id, {
              password: await ctx.context.password.hash(password),
            });

            // Send verification email
            const verificationToken =
              await ctx.context.internalAdapter.createVerificationToken({
                userId: user.id,
                type: "email-verification",
              });

            const verificationUrl = `${env.BETTER_AUTH_URL}/api/auth/verify-email?token=${verificationToken.token}&callbackURL=/`;

            // await sendEmail({
            //   to: email,
            //   subject: "Verify your admin account",
            //   text: `Click the link to verify your admin account: ${verificationUrl}`,
            //   html: `<p>Click <a href="${verificationUrl}">here</a> to verify your admin account.</p>`,
            // });
            console.log(`verificationUrl: ${verificationUrl}`);

            return ctx.json({
              message:
                "Admin account created. Please check your email for verification.",
              userId: user.id,
            });
          },
        ),
      },
    },
    {
      id: "staff",
      endpoints: {
        signInStaff: createAuthEndpoint(
          "/staff/sign-in",
          {
            method: "POST",
            body: z.object({
              staffId: z.string(),
              password: z.string(),
            }),
          },
          async (ctx) => {
            const { staffId, password } = ctx.body;
            const staff = await Staff.findOne({ staffId, isActive: true });
            if (!staff)
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials or inactive account",
              });
            const isValid = await bcrypt.compare(password, staff.password);
            if (!isValid)
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials",
              });
            // Create session
            const session = await ctx.context.internalAdapter.createSession({
              userId: staff._id.toString(),
              attributes: {
                ipAddress:
                  ctx.request?.headers.get("x-forwarded-for") || "unknown",
                userAgent: ctx.request?.headers.get("user-agent") || "unknown",
              },
            });
            // Set session cookie
            ctx.setCookies(
              ctx.context.authCookies.sessionToken.name,
              session.session.token,
              {
                ...ctx.context.authCookies.sessionToken.options,
                maxAge: ctx.context.session.expiresIn,
              },
            );
            return ctx.json({ session });
          },
        ),
      },
    },
  ],

  telemetry: {
    enabled: false,
  },

  logger: {
    level: "error",
  },
});
console.log("✅ better-auth configured");

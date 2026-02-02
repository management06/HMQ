import { betterAuth } from "better-auth/minimal";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { createAuthEndpoint, APIError } from "better-auth/api";
import { z } from "zod";
import env from "./env.js";

/* ------------------------------------------------------------------ */
/* Database                                                           */
/* ------------------------------------------------------------------ */

const client = new MongoClient(env.MONGO_URI);
await client.connect();
const db = client.db();

/* ------------------------------------------------------------------ */
/* Auth Configuration                                                 */
/* ------------------------------------------------------------------ */

export const auth = betterAuth({
  appName: "HMQ",

  baseURL: env.BETTER_AUTH_URL,
  basePath: "/api/auth",
  secret: env.BETTER_AUTH_SECRET,

  trustedOrigins: ["http://localhost:3000"],

  database: mongodbAdapter(db),

  /* ---------------------------------------------------------------- */
  /* Email + Password (PLATFORM ADMIN + RESTAURANT OWNER)              */
  /* ---------------------------------------------------------------- */

  emailAndPassword: {
    enabled: true,
    disableSignUp: false, // ✅ Restaurant owners can sign up
    minPasswordLength: 8,
    autoSignIn: true,
    requireEmailVerification: true,
  },

  emailVerification: {
     autoSignInAfterVerification: true, 
     
  sendVerificationEmail: async ({ user, url, token }, request) => {
    // You can modify the URL if needed (frontend redirect)
    const clientUrl = new URL(url);
    clientUrl.protocol = "http:";
    clientUrl.host = "localhost:3000"; // frontend
    clientUrl.pathname = "/verify-email"; // optional page

    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("📧 EMAIL VERIFICATION TRIGGERED");
    console.log("User:", user.email);
    console.log("Token:", token);
    console.log("Verification URL:", clientUrl.toString());
    console.log(
      "IP:",
      request?.headers.get("x-forwarded-for") || "unknown",
    );
    console.log(
      "UA:",
      request?.headers.get("user-agent") || "unknown",
    );
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

    // Later (production):
    // await sendEmail({ to: user.email, link: clientUrl.toString() })
  },
},

  /* ---------------------------------------------------------------- */
  /* Sessions                                                         */
  /* ---------------------------------------------------------------- */

  session: {
    expiresIn: 60 * 60 * 24 * 365, // 1 year (no auto logout)
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60,
    },
  },

  /* ---------------------------------------------------------------- */
  /* User Schema (SINGLE SOURCE OF TRUTH)                              */
  /* ---------------------------------------------------------------- */

  user: {
    additionalFields: {
      role: {
        type: ["platform_admin", "restaurant_owner", "staff"],
        defaultValue: "restaurant_owner",
        input: false,
      },

      /* Restaurant scoped fields */
      restaurantId: { type: "string", input: false },
      branchId: { type: "string", input: false },

      /* Staff only */
      staffId: { type: "string", unique: true, input: false },

      isActive: {
        type: "boolean",
        defaultValue: true,
        input: false,
      },
    },
  },

  /* ---------------------------------------------------------------- */
  /* Hooks                                                            */
  /* ---------------------------------------------------------------- */

  hooks: {
    async beforeSignIn({ user }) {
      if (!user.isActive) {
        throw new APIError("FORBIDDEN", {
          message: "Account is disabled",
        });
      }

      if (
        (user.role === "platform_admin" ||
          user.role === "restaurant_owner") &&
        !user.emailVerified
      ) {
        throw new APIError("FORBIDDEN", {
          message: "Please verify your email",
        });
      }
    },

    // Persist client IP when a session is created
    async afterSignIn({ session, request, context }) {
      const ip = request?.headers.get("x-forwarded-for") || request?.socket?.remoteAddress || "";
      if (session && ip) {
        try {
          await context.internalAdapter.updateSession(session.id, { ipAddress: ip });
        } catch (err) {
          console.error("Failed to persist session IP:", err);
        }
      }
    },
  },

  /* ---------------------------------------------------------------- */
  /* Custom Endpoints                                                 */
  /* ---------------------------------------------------------------- */

  plugins: [
    /* ================================================================ */
    /* PLATFORM ADMIN (YOU) – ONE TIME CREATION                         */
    /* ================================================================ */

    {
      id: "platform-admin",
      endpoints: {
        createPlatformAdmin: createAuthEndpoint(
          "/internal/create-platform-admin",
          {
            method: "POST",
            body: z.object({
              name: z.string(),
              email: z.string().email(),
              password: z.string().min(8),
              secretKey: z.string(),
            }),
          },
          async (ctx) => {
            if (ctx.body.secretKey !== env.PLATFORM_ADMIN_SECRET) {
              throw new APIError("FORBIDDEN", {
                message: "Unauthorized",
              });
            }

            const existing =
              await ctx.context.internalAdapter.findUserByEmail(
                ctx.body.email,
              );

            if (existing) {
              throw new APIError("BAD_REQUEST", {
                message: "Admin already exists",
              });
            }

            const user = await ctx.context.internalAdapter.createUser({
              name: ctx.body.name,
              email: ctx.body.email,
              role: "platform_admin",
              emailVerified: true,
            });

            await ctx.context.internalAdapter.updateUser(user.id, {
              password: await ctx.context.password.hash(
                ctx.body.password,
              ),
            });

            return ctx.json({
              message: "Platform admin created successfully",
            });
          },
        ),
      },
    },

    /* ================================================================ */
    /* STAFF LOGIN (staffId + password)                                 */
    /* ================================================================ */

    {
      id: "staff-auth",
      endpoints: {
        staffSignIn: createAuthEndpoint(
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

            const user =
              await ctx.context.internalAdapter.findUser({
                staffId,
                role: "staff",
                isActive: true,
              });

            if (!user) {
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials",
              });
            }

            const valid = await ctx.context.password.verify(
              password,
              user.password,
            );

            if (!valid) {
              throw new APIError("UNAUTHORIZED", {
                message: "Invalid credentials",
              });
            }

            const session =
              await ctx.context.internalAdapter.createSession({
                userId: user.id,
                attributes: {
                  ipAddress:
                    ctx.request?.headers.get("x-forwarded-for") ||
                    "unknown",
                  userAgent:
                    ctx.request?.headers.get("user-agent") ||
                    "unknown",
                },
              });

            ctx.setCookies(
              ctx.context.authCookies.sessionToken.name,
              session.session.token,
              {
                ...ctx.context.authCookies.sessionToken.options,
                maxAge: ctx.context.session.expiresIn,
              },
            );

            return ctx.json({
              message: "Staff login successful",
            });
          },
        ),
      },
    },
  ],

  telemetry: { enabled: false },

  logger: {
    level: "error",
  },
});

console.log("✅ Better Auth configured (FINAL – PLATFORM SAFE)");

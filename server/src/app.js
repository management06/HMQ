import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./config/betterauth.js";
import routes from "./routes.js";

const app = express();

/**
 * CORS middleware FIRST
 */
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  }),
);

/**
 * Better Auth
 */
app.all("/api/auth/*splat", toNodeHandler(auth));

/**
 * Then JSON middleware
 */
app.use(express.json());

/**
 * App routes
 */
app.use("/api", routes);

export default app;

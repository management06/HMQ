import dotenv from "dotenv";
dotenv.config();

import http from "http";
import app from "./app.js";
import connectDB from "./config/database.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server (future-ready for WebSockets)
const server = http.createServer(app);

// Connect DB first, then start server
const startServer = async () => {
  try {
    await connectDB();
    server.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("❌ Failed to start server", error);
    process.exit(1);
  }
};

startServer();

// Graceful shutdown (important for production)
process.on("SIGTERM", () => {
  logger.info("SIGTERM received. Shutting down...");
  server.close(() => {
    logger.info("Process terminated");
  });
});

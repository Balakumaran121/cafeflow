import { env } from "./config/env.js";
import { prisma } from "./lib/prisma.js";
import app from "./app.js";

async function startServer() {
  let isShuttingDown = false;
  try {
    await prisma.$connect();

    console.log("PostgreSQL connected successfully");

    const server = app.listen(env.PORT, () => {
      console.log(`Cafeflow API running on http://localhost:${env.PORT}`);
    });
    const shutdown = (signal: string) => {
      if (isShuttingDown) {
        console.log("Shutdown already in progress.");
        return;
      }
      isShuttingDown = true;
      const shutdownTimeout = setTimeout(() => {
        console.error("Graceful shutdown timed out. Forcing exit.");
        process.exit(1);
      }, 10_000);
      console.log(`${signal} received. Shutting down Cafeflow...`);

      server.close(async (error) => {
        clearTimeout(shutdownTimeout);
        if (error) {
          console.error("HTTP server shutdown failed:", error);
          process.exitCode = 1;
        }
        try {
          await prisma.$disconnect();
          console.log("PostgreSQL disconnected successfully ");
        } catch (disconnectError) {
          console.error("Database disconnected failed:", disconnectError);
          process.exitCode = 1;
        }
      });
    };
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start Cafeflow:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();

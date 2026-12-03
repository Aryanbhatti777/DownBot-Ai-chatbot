import { config } from "./config/env.js";
import { connectDatabase } from "./config/db.js";
import app from "./app.js";

/** Connects to MongoDB before accepting HTTP requests. */
async function startServer() {
  await connectDatabase();
  app.listen(config.port, () => {
    console.log(`Downbot API listening on port ${config.port}`);
  });
}

await startServer().catch((error) => {
  console.error("Server startup failed:", error);
  process.exitCode = 1;
});

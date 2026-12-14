import { assertStaticDirReady, createApp } from "./app.js";
import { PORT } from "./config.js";
import { initializeDatabase } from "./db/migrations.js";
import { log } from "./logger.js";

async function start() {
  assertStaticDirReady();
  await initializeDatabase();

  createApp().listen(PORT, () => log("info", "server listening"));
}

start().catch((err) => {
  log("error", "server startup failed", {
    error: err instanceof Error ? err.message : String(err)
  });
  process.exit(1);
});

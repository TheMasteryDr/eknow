import EmbeddedPostgres from "embedded-postgres";
import path from "path";
import fs from "fs";

async function main() {
  const dataDir = path.resolve(process.cwd(), ".pg-data");
  const pg = new EmbeddedPostgres({
    databaseDir: dataDir,
    user: "postgres",
    password: "postgres",
    port: 5439,
    persistent: true,
    onLog: (msg) => {
      if (process.env.DEBUG_PG) console.log(msg);
    },
    onError: (err) => console.error("[postgres]", err),
  });

  if (!fs.existsSync(path.join(dataDir, "PG_VERSION"))) {
    console.log("Initialising local PostgreSQL cluster in .pg-data ...");
    await pg.initialise();
  }

  console.log("Starting local PostgreSQL on localhost:5439 ...");
  await pg.start();

  try {
    await pg.createDatabase("eknowfx");
    console.log("Created database 'eknowfx'.");
  } catch {
    console.log("Database 'eknowfx' already exists.");
  }

  console.log("POSTGRES_READY postgresql://postgres:postgres@localhost:5439/eknowfx");

  const shutdown = async () => {
    console.log("Stopping local PostgreSQL...");
    await pg.stop();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

main().catch((err) => {
  console.error("Failed to start local PostgreSQL:", err);
  process.exit(1);
});

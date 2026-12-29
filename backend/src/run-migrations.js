import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createDatabasePool } from "./config/database.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const migrationsDirectory = path.resolve(here, "../database/migrations");
const pool = createDatabasePool();

async function run() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id VARCHAR(255) NOT NULL,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const files = (await fs.readdir(migrationsDirectory))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of files) {
    const [existing] = await pool.query(
      "SELECT id FROM schema_migrations WHERE id = ?",
      [file],
    );
    if (existing.length > 0) continue;

    const sql = await fs.readFile(path.join(migrationsDirectory, file), "utf8");
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      for (const statement of sql.split(";").map((item) => item.trim()).filter(Boolean)) {
        await connection.query(statement);
      }
      await connection.query(
        "INSERT INTO schema_migrations (id) VALUES (?)",
        [file],
      );
      await connection.commit();
      console.log(`Applied migration ${file}`);
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

}

run()
  .then(() => pool.end())
  .catch(async (error) => {
    console.error("Migration failed", error.message);
    await pool.end();
    process.exitCode = 1;
  });

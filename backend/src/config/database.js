import mysql from "mysql2/promise";
import { env } from "./env.js";

function manualDatabaseConfigured() {
  return Boolean(env.DB_NAME && env.DB_USER);
}

export function createDatabasePool() {
  if (!env.DATABASE_URL && !manualDatabaseConfigured()) {
    throw new Error("Database configuration is missing. Set DATABASE_URL or DB_NAME and DB_USER.");
  }

  if (env.DATABASE_URL) {
    return mysql.createPool(env.DATABASE_URL, {
      charset: "utf8mb4",
      timezone: "+00:00",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
    });
  }

  return mysql.createPool({
    host: env.DB_HOST || "127.0.0.1",
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    charset: "utf8mb4",
    timezone: "+00:00",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
  });
}

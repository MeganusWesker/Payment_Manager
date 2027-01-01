import { Pool } from "pg";
import {
  DB_HOST,
  DB_PORT,
  DB_NAME,
  DB_USER,
  DB_USER_PASSWORD,
} from "../utils/constant.js";

export const pool = new Pool({
  host: DB_HOST,
  port: DB_PORT,
  database: DB_NAME,
  user: DB_USER,
  password: DB_USER_PASSWORD,

  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000,
});
pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

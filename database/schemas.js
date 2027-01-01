import { pool } from "../config/database.js";

async function createUsersTable() {
  let client = null;
  try {
    client = await pool.connect();
    const query = `
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(200) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
     );
    `;
    await client.query(query);
  } catch (error) {
    console.log(error, "logging here error");
    throw error;
  } finally {
    if (client) client.release();
  }
}

async function createWalletsTable() {}

async function createPaymentsTable() {}

async function createLedgerEntriesTable() {}

async function createIdempotencyTable() {}

async function createWebhookEventsTable() {}

export { createUsersTable };

import { pool } from "../config/database.js";

async function runTableCreationQuery(query) {
  let client = null;
  try {
    client = await pool.connect();
    await client.query(query);
  } catch (error) {
    console.log(error, "logging here error");
    throw error;
  } finally {
    if (client) client.release();
  }
}

async function createUsersTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        email VARCHAR(200) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        password TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
     );
    `;

  await runTableCreationQuery(query);
}

async function createWalletsTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS wallets (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        balance NUMERIC(20, 2) NOT NULL DEFAULT 0,
        status VARCHAR(20) NOT NULL DEFAULT 'active',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CHECK (balance >= 0)
     );
    `;

  await runTableCreationQuery(query);
}

async function createTransactionsTable() {
  // status -> pending, failed, sucess.
  const query = `
    CREATE TABLE IF NOT EXISTS transactions (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        sender_wallet_id BIGINT NOT NULL REFERENCES wallets(id),
        receiver_wallet_id BIGINT NOT NULL REFERENCES wallets(id),
        amount NUMERIC(20,2) NOT NULL CHECK (amount > 0),
        idempotency_key VARCHAR(30) NOT NULL,
        status VARCHAR(30) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'SUCCESS', 'FAILED')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

        CHECK (sender_wallet_id <> receiver_wallet_id),
        UNIQUE (sender_wallet_id, idempotency_key)
     );
    `;

  await runTableCreationQuery(query);
}

async function createLedgerEntriesTable() {
  const query = `
    CREATE TABLE IF NOT EXISTS ledger (
        id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
        transaction_id BIGINT NOT NULL REFERENCES transactions(id),
        wallet_id BIGINT NOT NULL REFERENCES wallets(id),
        amount NUMERIC(20,2) NOT NULL CHECK (amount > 0),
        type VARCHAR(30) NOT NULL CHECK (type IN ('DEBIT', 'CREDIT')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
     );
    `;

  await runTableCreationQuery(query);
}

async function createIdempotencyTable() {}

async function createWebhookEventsTable() {}

export { createUsersTable, createWalletsTable, createTransactionsTable,createLedgerEntriesTable };

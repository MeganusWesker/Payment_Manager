import {
  createLedgerEntriesTable,
  createTransactionsTable,
  createUsersTable,
  createWalletsTable,
} from "./schemas.js";

export async function initializeDatabase() {
  await createUsersTable();
  await createWalletsTable();
  await createTransactionsTable();
  await createLedgerEntriesTable();

  console.log("Database initialized!");
}

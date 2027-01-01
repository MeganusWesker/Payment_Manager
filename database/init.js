import { createUsersTable } from "./schemas.js";

export async function initializeDatabase() {
  await createUsersTable();
  //   await createWalletsTable();
  //   await createPaymentsTable();
  //   await createLedgerEntriesTable();

  console.log("Database initialized!");
}

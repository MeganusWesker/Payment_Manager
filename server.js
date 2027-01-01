import express from "express";
import { config } from "dotenv";
import { initializeDatabase } from "./database/init.js";
const app = express();

config({ path: ".env" });
const PORT = process.env.PORT || 3000;

initializeDatabase();

app.get("/", (req, res) => {
  res.send("Working as expected yeah");
});

app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});

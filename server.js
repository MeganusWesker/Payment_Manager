import express from "express";
import { config } from "dotenv";
import { initializeDatabase } from "./database/init.js";
import mainRoute from "./routes/mainRoute.js";
import { handleError } from "./middleware/error.js";

const app = express();

config({ path: ".env" });
const PORT = process.env.PORT || 3000;

app.use(express.json());

initializeDatabase();

app.get("/", (req, res) => {
  res.send("Working as expected yeah");
});

app.use("/api/v1/", mainRoute);

app.use(handleError);

app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
});

import express from "express";
const router = express.Router();
import { register } from "../controller/mainController.js";

router.post("/users/register", register);

export default router;

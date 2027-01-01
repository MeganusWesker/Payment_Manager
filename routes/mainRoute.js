import express from "express";
const router = express.Router();
import { login, register } from "../controller/mainController.js";

router.post("/users/register", register);
router.post("/users/login", login);

export default router;

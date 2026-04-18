import { Router } from "express";
import { login, cadastro } from "../controllers/authController.js";

const router = Router();

router.post("/cadastro", cadastro);
router.post("/login", login);

export default router;
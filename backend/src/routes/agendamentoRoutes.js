import { Router } from "express";
import { criarAgendamento } from "../controllers/agendamentoController.js";
import { auth } from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/", auth, criarAgendamento);

export default router;
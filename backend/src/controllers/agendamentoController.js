import { pool } from "../config/db.js";
import validator from "validator";

// ============================
// FUNÇÕES AUXILIARES
// ============================

function isFimDeSemana(data) {
  const dia = new Date(data).getDay();
  return dia === 0 || dia === 6;
}

function calcularNoites(checkin, checkout) {
  const d1 = new Date(checkin);
  const d2 = new Date(checkout);

  const diff = d2 - d1;

  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function calcularValor(tipo, pessoas, dataInicio, dataFim) {
  let total = 0;
  const fimDeSemana = isFimDeSemana(dataInicio);

  if (tipo === "day_use") {
    if (fimDeSemana) {
      total = 1200;

      if (pessoas > 40) {
        const extras = pessoas - 40;
        total += extras * 25;
      }
    } else {
      if (pessoas <= 2) total = 300;
      else if (pessoas <= 5) total = 450;
      else if (pessoas <= 10) total = 700;
      else if (pessoas <= 20) total = 1000;
      else if (pessoas <= 40) total = 1200;
      else {
        const extras = pessoas - 40;
        total = 1200 + extras * 25;
      }
    }
  }

  if (tipo === "pernoite") {
    const noites = calcularNoites(dataInicio, dataFim);

    if (noites <= 0) return 0;

    let valorDiaria = 0;

    if (fimDeSemana) {
      valorDiaria = 2500;
    } else {
      if (pessoas <= 2) valorDiaria = 800;
      else if (pessoas <= 5) valorDiaria = 1200;
      else if (pessoas <= 10) valorDiaria = 1600;
      else valorDiaria = 2000;
    }

    if (noites === 1) {
      total = valorDiaria;
    } else {
      total = valorDiaria + (noites - 1) * (valorDiaria / 2);
    }
  }

  return total;
}

// ============================
// CONTROLLER
// ============================

export const criarAgendamento = async (req, res) => {
  const userId = req.user.id;

  let { tipo, dataInicio, dataFim, pessoas, motivo } = req.body;

  try {
    console.log("BODY:", req.body);

    // 🧼 sanitize
    motivo = validator.escape(motivo || "");

    // ✅ validações
    if (!tipo || !dataInicio || !pessoas) {
      return res.status(400).json({ error: "Dados obrigatórios faltando" });
    }

    if (pessoas <= 0) {
      return res.status(400).json({ error: "Número de pessoas inválido" });
    }

    if (tipo === "pernoite" && !dataFim) {
      return res.status(400).json({ error: "Checkout obrigatório" });
    }

    // 👉 define intervalo correto
    const inicio = dataInicio;
    const fim = dataFim || dataInicio;

    // ============================
    // 🔒 VERIFICAR CONFLITO RESERVAS
    // ============================

    const [conflitos] = await pool.query(
      `SELECT id FROM reservas 
       WHERE status != 'cancelado'
       AND (? <= checkout AND ? >= checkin)`,
      [inicio, fim]
    );

    if (conflitos.length > 0) {
      return res.status(400).json({
        error: "Já existe uma reserva nesse período"
      });
    }

    // ============================
    // 🚫 VERIFICAR DATAS BLOQUEADAS
    // ============================

    const [bloqueadas] = await pool.query(
      `SELECT id FROM datas_bloqueadas 
       WHERE data BETWEEN ? AND ?`,
      [inicio, fim]
    );

    if (bloqueadas.length > 0) {
      return res.status(400).json({
        error: "Data bloqueada pelo sistema"
      });
    }

    // 💰 cálculo seguro (BACK É A FONTE DA VERDADE)
    const valor = calcularValor(tipo, pessoas, inicio, fim);

    if (valor <= 0) {
      return res.status(400).json({ error: "Erro ao calcular valor" });
    }

    // 💾 salvar no banco
    await pool.query(
      `INSERT INTO reservas 
      (user_id, tipo, checkin, checkout, pessoas, motivo, valor_total, status) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        tipo,
        inicio,
        tipo === "day_use" ? inicio : fim,
        pessoas,
        motivo,
        valor,
        "pendente"
      ]
    );

    res.status(201).json({
      message: "Agendamento criado com sucesso",
      valor
    });

  } catch (err) {
    console.error("ERRO AGENDAMENTO:", err);
    res.status(500).json({ error: err.message });
  }
};
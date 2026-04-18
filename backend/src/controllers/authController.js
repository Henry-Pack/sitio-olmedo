import { pool } from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
 

// REGISTER
export const cadastro = async (req, res) => {


    const { nome, email, senha, numero } = req.body;

    try {
        console.log("BODY:", req.body);
        const hash = await bcrypt.hash(senha, 10);

        await pool.query(
            "INSERT INTO users (nome, email, senha, numero) VALUES (?, ?, ?, ?)",
            [nome, email, hash, numero]
        );

        res.json({ message: "Usuário criado" });
    } catch (err) {
        console.error("ERRO NO CADASTRO:", err);
        res.status(500).json({ error: err.message });
    };

};

// LOGIN
export const login = async (req, res) => {
    const { email, senha } = req.body;

    try {
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (rows.length === 0) {
            return res.status(400).json({ error: "Usuário não encontrado" });
        }

        const user = rows[0];

        const valid = await bcrypt.compare(senha, user.senha);

        if (!valid) {
            return res.status(400).json({ error: "Senha inválida" });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.tipo
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token });

    } catch (err) {
        console.error("ERRO NO LOGIN:", err);
        res.status(500).json({ error: err.message });
    }
};
import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log("HEADER:", authHeader);

  if (!authHeader) {
    return res.status(401).json({ error: "Sem token" });
  }

  const token = authHeader.split(" ")[1]; // ✅ corrigido

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    next();
  } catch (err) {
    console.log("ERRO JWT:", err.message);
    return res.status(401).json({ error: "Token inválido" });
  }
};
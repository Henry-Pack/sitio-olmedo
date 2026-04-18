import app from "./src/app.js";

import dotenv from "dotenv";

dotenv.config({ path: "./.env" }); 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando na porta " + PORT);
});
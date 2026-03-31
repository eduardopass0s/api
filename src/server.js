import express from "express";
import { tarefas } from "./dados.js";

const app = express();
const PORTA = 3000;

// Permitir JSON
app.use(express.json());

/* =========================
   ROTA GET
========================= */
app.get("/tarefas", (req, res) => {
  res.status(200).json(tarefas);
});

/* =========================
   ROTA POST
========================= */
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  // Validação
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({
      erro: "Título é obrigatório."
    });
  }

  const novaTarefa = {
    id: tarefas.length + 1,
    titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);

  res.status(201).json(novaTarefa);
});

/* =========================
   INICIAR SERVIDOR
========================= */
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
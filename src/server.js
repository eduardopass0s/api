import express from "express";
import { tarefas } from "./dados.js";

const app = express();
const PORTA = 3000;

app.use(express.json());

/* =========================
   GET - LISTAR TODAS
========================= */
app.get("/tarefas", (req, res) => {
  res.status(200).json(tarefas);
});

/* =========================
   GET - BUSCAR POR ID
========================= */
app.get("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  res.status(200).json(tarefa);
});

/* =========================
   POST - CRIAR
========================= */
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ erro: "Título é obrigatório." });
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
   PUT - EDITAR
========================= */
app.put("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);
  const { titulo, concluida } = req.body;

  const tarefa = tarefas.find(t => t.id === id);

  if (!tarefa) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  if (titulo !== undefined) {
    if (titulo.trim() === "") {
      return res.status(400).json({ erro: "Título não pode ser vazio." });
    }
    tarefa.titulo = titulo;
  }

  if (concluida !== undefined) {
    tarefa.concluida = concluida;
  }

  res.status(200).json(tarefa);
});

/* =========================
   DELETE - REMOVER
========================= */
app.delete("/tarefas/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = tarefas.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Tarefa não encontrada" });
  }

  tarefas.splice(index, 1);

  res.status(200).json({ mensagem: "Tarefa removida com sucesso" });
});

/* ========================= */
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
import { Router } from "express";

const router = Router();

// In-memory "database".
// Heads up: this resets every time the server restarts or redeploys.
let todos = [
  { id: 1, title: "Fork this project", completed: true },
  { id: 2, title: "Run it on your computer", completed: false },
  { id: 3, title: "Deploy it online", completed: false },
];
let nextId = 4;

// READ all to-dos
// GET /api/todos
router.get("/", (req, res) => {
  res.json(todos);
});

// READ one to-do
// GET /api/todos/:id
router.get("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "To-do not found" });
  }
  res.json(todo);
});

// CREATE a to-do
// POST /api/todos   body: { "title": "Buy milk" }
router.post("/", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const todo = { id: nextId++, title, completed: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// UPDATE a to-do
// PUT /api/todos/:id   body: { "title"?: "...", "completed"?: true }
router.put("/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: "To-do not found" });
  }
  if (req.body.title !== undefined) {
    const title = String(req.body.title).trim();
    if (!title) {
      return res.status(400).json({ error: "Title can't be empty" });
    }
    todo.title = title;
  }
  if (req.body.completed !== undefined) {
    todo.completed = Boolean(req.body.completed);
  }
  res.json(todo);
});

// DELETE a to-do
// DELETE /api/todos/:id
router.delete("/:id", (req, res) => {
  const index = todos.findIndex((t) => t.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: "To-do not found" });
  }
  todos.splice(index, 1);
  res.status(204).end();
});

export default router;

import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import todosRouter from "./routes/todos.js";

const app = express();
const PORT = process.env.PORT || 3001;

// ---- Middleware ----
// Lets the server read JSON from request bodies (req.body)
app.use(express.json());

// Allows the frontend to call this API from a different address.
// Locally the Vite proxy handles this, but it matters once deployed separately.
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);

// ---- API routes ----
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/todos", todosRouter);

// ---- Serve the React app in production ----
// After `npm run build`, the frontend lives in client/dist.
// If that folder exists, Express serves it, so the whole app runs as ONE service.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.join(__dirname, "..", "client", "dist");

if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  // Any route that isn't /api/... gets the React app
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

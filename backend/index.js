import express from "express";
import cors from "cors";
import { getPosts, createPost } from "./queries.js";

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.get("/posts", getPosts);
app.post("/posts", createPost);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

import { Router } from "express";
import {
  getAllAuthors,
  getAuthorById,
  createAuthor,
  updateAuthorById,
  deleteAuthorById,
} from "../services/authors.service.js";

const router = Router();

// GET /api/authors
router.get("/api/authors", (_req, res) => {
  res.json(getAllAuthors());
});

// GET /api/authors/:id
router.get("/api/authors/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  try {
    res.json(getAuthorById(id));
  } catch {
    res.status(404).json({ message: "Author not found" });
  }
});

// POST /api/authors
router.post("/api/authors", (req, res) => {
  try {
    const author = createAuthor(req.body);
    res.status(201).json(author);
  } catch {
    res.status(400).json({ message: "Invalid birthYear" });
  }
});

// PATCH /api/authors/:id
router.patch("/api/authors/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  try {
    res.json(updateAuthorById(id, req.body));
  } catch (e: any) {
    if (e.message === "NOT_FOUND") {
      res.status(404).json({ message: "Author not found" });
    } else {
      res.status(400).json({ message: "Invalid birthYear" });
    }
  }
});

// DELETE /api/authors/:id
router.delete("/api/authors/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  try {
    deleteAuthorById(id);
    res.status(204).send();
  } catch {
    res.status(404).json({ message: "Author not found" });
  }
});

export default router;
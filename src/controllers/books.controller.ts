
import { Router } from "express";
import {
  CreateBook,
  DeleteBookById,
  GetAll,
  GetBookById,
  UpdateBookById,
} from "../services/books.service.js";

const router = Router();

router.get("/books", GetAll);

router.post("/books", CreateBook);

router.get("/books/:id", GetBookById);

router.put("/books/:id", UpdateBookById);

router.delete("/books/:id", DeleteBookById);

export default router;

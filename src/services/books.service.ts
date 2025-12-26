import { books } from "../db/books.store.js";
import { type Request, type Response } from "express";
import Book from "../models/Book.model.js";

let nextId: number = 3;

export function GetAll(req: Request, res: Response) {
  res.json(books);
}

export function CreateBook(req: Request, res: Response) {
  const { title, author, description, year } = req.body;

  if (!title || !author || !description || !year) {
    return res.status(400).json({ message: "Missing field" });
  }

  const book: Book = {
    id: nextId++,
    title: title,
    author: author,
    description: description,
    year: year,
  };

  books.push(book);
  res.status(201).json(book);
}

export function GetBookById(req: Request, res: Response) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  const book = books.find((b: { id: number; }) => b.id === id);

  if (!book) {
    return res.status(404).json({ message: `Book with ID ${id} not found` });
  }

  res.status(200).json(book);
}

export function UpdateBookById(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  const book = books.find((b: { id: number; }) => b.id === id);
  if (!book) {
    return res.status(404).json({ message: `Book with ID ${id} not found` });
  }

  const { title, author, description, year } = req.body;
  //   if (!title || !author || !description || !year) {
  //     return res.status(400).json({ message: "Missing field" });
  //   }

  book.title = title || book.title;

  book.author = author || book.author;

  book.description = description || book.description;

  book.year = year || book.year;

  res.status(201).json(book);
}

export function DeleteBookById(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  const index = books.findIndex((b: { id: number; }) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Book with ID ${id} not found` });
  }

  books.splice(index, 1);
  res.status(204).send();
}
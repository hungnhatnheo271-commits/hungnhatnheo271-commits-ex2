import { authors } from "../db/authors.store.js";
import type { Author } from "../models/authors.model.js";

let nextAuthorId = 3;

const CURRENT_YEAR = new Date().getFullYear();

// GET /api/authors
export function getAllAuthors(): Author[] {
  return authors;
}

// GET /api/authors/:id
export function getAuthorById(id: number): Author {
  const author = authors.find((a) => a.id === id);
  if (!author) {
    throw new Error("NOT_FOUND");
  }
  return author;
}

// POST /api/authors
export function createAuthor(data: Omit<Author, "id">): Author {
  if (data.birthYear >= CURRENT_YEAR) {
    throw new Error("INVALID_BIRTH_YEAR");
  }

  const author: Author = {
    id: nextAuthorId++,
    ...data,
  };

  authors.push(author);
  return author;
}

// PATCH /api/authors/:id
export function updateAuthorById(
  id: number,
  data: Partial<Omit<Author, "id">>
): Author {
  const author = authors.find((a) => a.id === id);
  if (!author) {
    throw new Error("NOT_FOUND");
  }

  if (data.birthYear && data.birthYear >= CURRENT_YEAR) {
    throw new Error("INVALID_BIRTH_YEAR");
  }

  author.name = data.name ?? author.name;
  author.country = data.country ?? author.country;
  author.birthYear = data.birthYear ?? author.birthYear;

  return author;
}

// DELETE /api/authors/:id
export function deleteAuthorById(id: number): void {
  const index = authors.findIndex((a) => a.id === id);
  if (index === -1) {
    throw new Error("NOT_FOUND");
  }

  authors.splice(index, 1);
}
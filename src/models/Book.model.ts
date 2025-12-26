
import type { Author } from "./authors.model.js";

interface Book {
  id: number;
  title: string;
  author: Author;
  description: string;
  year: number;
}

export default Book;

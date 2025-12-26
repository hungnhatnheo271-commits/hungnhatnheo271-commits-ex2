import express from "express";
let books = [
    { id: 1, title: "1984", author: "George Orwell", description: "Dystopian novel", year: 1949 },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", description: "Classic novel", year: 1960 },
];
const app = express().use(express.json());
app.get("/books", (req, res) => {
    res.json(books);
});
app.post("/books", (req, res) => {
    const { id, title, author, description, year } = req.body;
    if (!id || !title || !author || !description || !year) {
        return res.status(400).json({ error: "All book fields are required." });
    }
    const newBook = { id, title, author, description, year };
    books.push(newBook);
    res.status(201).json(newBook);
});
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid book ID." });
    }
    const book = books.find(b => b.id === id);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    res.json(book);
});
app.put("/books", (req, res) => {
    const { id, title, author, year } = req.query;
    const { newTitle, newAuthor, newDescription, newYear } = req.body;
    if (!id && !title && !author && !year) {
        return res.status(400).json({
            error: "Provide at least one search condition"
        });
    }
    const book = books.find(b => (id && b.id === Number(id)) ||
        (title && b.title.toLowerCase().includes(String(title).toLowerCase())) ||
        (author && b.author.toLowerCase().includes(String(author).toLowerCase())) ||
        (year && b.year === Number(year)));
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }
    if (newTitle !== undefined)
        book.title = newTitle;
    if (newAuthor !== undefined)
        book.author = newAuthor;
    if (newDescription !== undefined)
        book.description = newDescription;
    if (newYear !== undefined)
        book.year = newYear;
    res.json({
        message: "Book updated successfully",
        book
    });
});
app.delete("/books", (req, res) => {
    const { id, title, author, year } = req.query;
    if (!id && !title && !author && !year) {
        return res.status(400).json({
            error: "Provide at least one delete condition"
        });
    }
    const index = books.findIndex(b => (id && b.id === Number(id)) ||
        (title && b.title.toLowerCase().includes(String(title).toLowerCase())) ||
        (author && b.author.toLowerCase().includes(String(author).toLowerCase())) ||
        (year && b.year === Number(year)));
    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }
    const deletedBook = books.splice(index, 1)[0];
    res.json({
        message: "Book deleted successfully",
        book: deletedBook
    });
});
const PORT = 9999;
const HOST = "192.168.20.209";
app.listen(PORT, HOST, () => {
    console.log(`Server is running at http://${HOST}:${PORT}`);
});
//# sourceMappingURL=index.js.map
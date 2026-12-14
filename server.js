
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON request data
app.use(express.json());

// Temporary in-memory storage for books
let books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear"
    },
    {
        id: 3,
        title: "Wings of Fire",
        author: "A.P.J. Abdul Kalam"
    }
];

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to BookVault API!");
});


// GET: Retrieve all books
app.get("/books", (req, res) => {
    res.status(200).json(books);
});


// POST: Add a new book
app.post("/books", (req, res) => {

    const { title, author } = req.body;

    // Validate book details
    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            message: "Please provide both title and author."
        });
    }

    // Generate a new unique ID
    const newId = Math.max(0, ...books.map(book => book.id)) + 1;

    // Create a new book
    const newBook = {
        id: newId,
        title: title.trim(),
        author: author.trim()
    };

    // Add book to the array
    books.push(newBook);

    // Send response
    res.status(201).json({
        message: "Book added successfully!",
        book: newBook
    });
});


// PUT: Update an existing book
app.put("/books/:id", (req, res) => {

    const bookId = Number(req.params.id);
    const { title, author } = req.body;

    // Validate book ID
    if (!Number.isInteger(bookId) || bookId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid book ID."
        });
    }

    // Find the book using its ID
    const book = books.find(book => book.id === bookId);

    // Check whether the book exists
    if (!book) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    // Validate updated details
    if (
        typeof title !== "string" ||
        typeof author !== "string" ||
        !title.trim() ||
        !author.trim()
    ) {
        return res.status(400).json({
            message: "Please provide valid title and author."
        });
    }

    // Update book details
    book.title = title.trim();
    book.author = author.trim();

    // Send response
    res.status(200).json({
        message: "Book updated successfully!",
        book: book
    });
});


// DELETE: Remove a book
app.delete("/books/:id", (req, res) => {

    const bookId = Number(req.params.id);

    // Validate book ID
    if (!Number.isInteger(bookId) || bookId <= 0) {
        return res.status(400).json({
            message: "Please provide a valid book ID."
        });
    }

    // Find the book
    const book = books.find(book => book.id === bookId);

    // Check whether the book exists
    if (!book) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    // Remove the book from the array
    books = books.filter(book => book.id !== bookId);

    // Send response
    res.status(200).json({
        message: "Book deleted successfully!",
        book: book
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`BookVault server is running on http://localhost:${PORT}`);
});

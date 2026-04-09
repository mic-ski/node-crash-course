// 04-full-api.js
// Run: node day-08/04-full-api.js
//
// GET all:         curl http://localhost:3000/books
// GET one:         curl http://localhost:3000/books/1
// POST new:        curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d "{\"title\":\"Dune\",\"author\":\"Herbert\"}"
// GET after POST:  curl http://localhost:3000/books

const express = require("express");
const app = express();

app.use(express.json());

let books = [
  { id: 1, title: "The Hobbit", author: "Tolkien" },
  { id: 2, title: "1984",       author: "Orwell"  },
];

let nextId = 3;

// GET /books — all books
app.get("/books", function (req, res) {
  res.json(books);
});

// GET /books/:id — one book
app.get("/books/:id", function (req, res) {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `No book with id ${id}` });
  }

  res.json(book);
});

// POST /books — create a new book
app.post("/books", function (req, res) {
  const { title, author } = req.body;

  // Validate
  if (!title || !author) {
    return res.status(400).json({ error: "title and author are required" });
  }

  const newBook = { id: nextId++, title, author };
  // id: nextId++  means: use the current value of nextId, THEN add 1
  // title, author  is shorthand for title: title, author: author

  books.push(newBook);
  res.status(201).json(newBook);
});

// 404 catch-all
app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, function () {
  console.log("Books API at http://localhost:3000");
  console.log("Routes: GET /books  GET /books/:id  POST /books");
});

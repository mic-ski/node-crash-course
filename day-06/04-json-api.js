// 04-json-api.js
// Run: node day-06/04-json-api.js
// A small JSON API — the kind you will build every day in Node.js

const express = require("express");
const app = express();

// In-memory data — just a plain array of objects (no database yet)
const books = [
  { id: 1, title: "The Hobbit",          author: "Tolkien",  year: 1937 },
  { id: 2, title: "1984",                author: "Orwell",   year: 1949 },
  { id: 3, title: "Dune",                author: "Herbert",  year: 1965 },
];

// GET /books — return all books as JSON
app.get("/books", function (req, res) {
  res.json(books); // sends the whole array
});

// GET /books/count — return just the count
app.get("/books/count", function (req, res) {
  res.json({ count: books.length });
});

// GET /info — server metadata
app.get("/info", function (req, res) {
  res.json({
    name: "Books API",
    version: "1.0",
    totalBooks: books.length,
    nodeVersion: process.version,
    timestamp: new Date().toISOString(),
  });
});

// GET / — welcome message
app.get("/", function (req, res) {
  res.send("Books API — try GET /books or GET /info");
});

// 404 fallback
app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, function () {
  console.log("Books API running at http://localhost:3000");
  console.log("Routes: GET /books  GET /books/count  GET /info");
});

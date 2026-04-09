// 03-params-vs-query.js
// Run: node day-07/03-params-vs-query.js
// Shows the difference between req.params and req.query side by side

const express = require("express");
const app = express();

// URL params  — part of the path — identify WHICH resource
// Query string — after the ?   — filter, sort, or configure HOW to return it

// Example: /books/42?format=short
//           ↑  ↑         ↑
//       route  param    query

const books = [
  { id: 1, title: "The Hobbit",   author: "Tolkien", year: 1937, genre: "fantasy" },
  { id: 2, title: "1984",         author: "Orwell",  year: 1949, genre: "dystopia" },
  { id: 3, title: "Dune",         author: "Herbert", year: 1965, genre: "sci-fi"  },
  { id: 4, title: "Neuromancer",  author: "Gibson",  year: 1984, genre: "sci-fi"  },
];

// GET /books — all books, optional ?genre= filter
app.get("/books", function (req, res) {
  const genre = req.query.genre; // may be undefined

  if (genre) {
    // filter() keeps only items where the condition is true
    const filtered = books.filter(b => b.genre === genre);
    return res.json(filtered);
  }

  res.json(books); // no filter — return all
});

// GET /books/:id — one specific book by ID (URL param)
app.get("/books/:id", function (req, res) {
  // req.params.id is a string — convert to number with Number()
  const id = Number(req.params.id);

  // find() returns the first matching item, or undefined if not found
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  res.json(book);
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
  console.log("Try: /books  /books?genre=sci-fi  /books/2  /books/99");
});

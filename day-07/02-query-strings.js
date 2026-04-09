// 02-query-strings.js
// Run: node day-07/02-query-strings.js
// Try: http://localhost:3000/search?q=node
//      http://localhost:3000/search?q=express&limit=5
//      http://localhost:3000/products?sort=price&order=asc

const express = require("express");
const app = express();

// Query strings come AFTER the ? in a URL
// /search?q=node&limit=5
//          ↑       ↑
//       key=value pairs, joined by &

// Express parses them automatically into req.query — an object
// /search?q=node&limit=5  →  req.query = { q: "node", limit: "5" }

app.get("/search", function (req, res) {
  // req.query is an object of all key=value pairs after the ?
  console.log("Query:", req.query);

  const q = req.query.q;          // the search term (may be undefined if not provided)
  const limit = req.query.limit;  // also a string — "5", not 5

  if (!q) {
    // If no ?q= was given, send an error
    return res.status(400).json({ error: "Missing required query param: q" });
    // return stops the function — nothing below this line runs
  }

  res.json({
    searchTerm: q,
    limit: limit || "no limit set", // || gives a default when the value is undefined
  });
});

app.get("/products", function (req, res) {
  // req.query works the same way for any route
  const sort = req.query.sort;   // e.g. "price"
  const order = req.query.order; // e.g. "asc"

  res.json({
    sort: sort || "default",
    order: order || "asc",
    note: "Values are always strings",
  });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
  console.log("Try: /search?q=node  or  /products?sort=price&order=desc");
});

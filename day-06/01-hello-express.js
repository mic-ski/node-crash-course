// 01-hello-express.js
// Run: node day-06/01-hello-express.js
// Then open: http://localhost:3000

const express = require("express"); // load Express (installed via npm)

const app = express(); // app is your server — an Express application object

// app.get(path, handler) — respond to GET requests at a specific path
// Express passes req and res automatically (same as Day 5, but cleaner)
app.get("/", function (req, res) {
  res.send("Hello from Express!"); // send a plain text response
});

// Start listening on port 3000
app.listen(3000, function () {
  console.log("Server running at http://localhost:3000");
});

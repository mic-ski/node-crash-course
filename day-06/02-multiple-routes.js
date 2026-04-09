// 02-multiple-routes.js
// Run: node day-06/02-multiple-routes.js
// Try: http://localhost:3000/  and  http://localhost:3000/about  and  http://localhost:3000/anything

const express = require("express");
const app = express();

// Each app.get() handles one route
// No more if/else chains — Express matches the URL automatically

app.get("/", function (req, res) {
  res.send("Home page"); // sends text/html by default
});

app.get("/about", function (req, res) {
  res.send("About page");
});

app.get("/contact", function (req, res) {
  res.send("Contact page");
});

// res.json() — sends JSON and automatically sets Content-Type: application/json
app.get("/status", function (req, res) {
  res.json({ ok: true, message: "Server is running" });
});

// app.use() with no path — runs for ANY request that didn't match above
// This is how you handle 404s in Express
app.use(function (req, res) {
  res.status(404).send("404 — Page not found");
  // .status(code) sets the status code — then chain .send() or .json()
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

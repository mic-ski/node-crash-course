// 03-req-res.js
// Run: node day-06/03-req-res.js
// Try visiting different URLs and watch the terminal

const express = require("express");
const app = express();

// req — the incoming request object
// Contains info about what the client sent
app.get("/inspect", function (req, res) {
  console.log("Method:", req.method);    // "GET"
  console.log("URL:", req.url);          // "/inspect"
  console.log("Path:", req.path);        // "/inspect" (same here, differs with query strings)
  console.log("Headers:", req.headers);  // object with all request headers

  res.send("Check your terminal for request details");
});

// res — the outgoing response object
// Controls what you send back

app.get("/demo-send", function (req, res) {
  res.send("Plain text or HTML"); // Content-Type: text/html automatically
});

app.get("/demo-json", function (req, res) {
  res.json({ name: "Alice", age: 30 }); // Content-Type: application/json automatically
});

app.get("/demo-status", function (req, res) {
  // Chain .status() before .send() or .json()
  res.status(201).json({ message: "Created successfully" });
});

app.get("/demo-chained", function (req, res) {
  // You can set headers manually too — but res.json() handles Content-Type for you
  res
    .status(200)
    .set("X-Custom-Header", "hello")
    .json({ ok: true });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

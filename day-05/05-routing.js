// 05-routing.js
// Routing — sending different responses depending on the URL
// This is the core of any web server or API
// Run: node day-05/05-routing.js

const http = require("http");

// Pretend in-memory data — a simple array of objects
const users = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob",   role: "user"  },
];

function sendJSON(res, statusCode, data) {
  // Helper to avoid repeating the same writeHead + JSON.stringify every time
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(function (req, res) {
  const method = req.method; // "GET", "POST", etc.
  const url = req.url;       // "/", "/users", "/about", ...

  console.log(method, url);  // log every request to the terminal

  // Route: GET /
  if (method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome to the Day 5 server!\n");

  // Route: GET /users  — return all users as JSON
  } else if (method === "GET" && url === "/users") {
    sendJSON(res, 200, users);

  // Route: GET /about
  } else if (method === "GET" && url === "/about") {
    sendJSON(res, 200, { name: "Day 5 Server", version: "1.0" });

  // No matching route — 404
  } else {
    sendJSON(res, 404, { error: "Route not found: " + url });
  }
});

// Visit:
//   http://localhost:3000/
//   http://localhost:3000/users
//   http://localhost:3000/about
//   http://localhost:3000/anything   ← gets 404

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

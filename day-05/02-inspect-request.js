// 02-inspect-request.js
// Look at what's inside the req (request) object
// Run: node day-05/02-inspect-request.js
// Then visit:
//   http://localhost:3000
//   http://localhost:3000/about
//   http://localhost:3000/anything/you/like

const http = require("http");

const server = http.createServer(function (req, res) {
  // req.method — the HTTP method: "GET", "POST", "PUT", "DELETE", etc.
  // req.url    — the path the browser requested, e.g. "/about"
  // req.headers — object of all request headers sent by the browser

  // console.log("--- New request ---");
  // console.log("Method:", req.method);    // → GET
  // console.log("URL:", req.url);          // → /about
  // console.log("Headers:", req.headers);  // → { host: 'localhost:3000', ... }

  res.writeHead(200, { "Content-Type": "text/plain" });
  // Send back a summary of what we received
  res.end("You requested: " + req.method + " " + req.url + "\n");
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000 — check the terminal after each request");
});

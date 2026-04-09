// 03-status-codes.js
// HTTP status codes — the number in every response that tells the browser what happened
// Run: node day-05/03-status-codes.js
// Then visit the URLs in the comments below

const http = require("http");

// Common status codes:
//   200 — OK              (success)
//   201 — Created         (something new was made)
//   301 — Moved Permanently (redirect to a new URL)
//   400 — Bad Request     (client sent something wrong)
//   404 — Not Found       (URL doesn't exist)
//   500 — Internal Server Error (something crashed on the server)

const server = http.createServer(function (req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("200 OK - everything is fine\n");
  } else if (req.url === "/created") {
    res.writeHead(201, { "Content-Type": "text/plain" });
    res.end("201 Created - a new resource was made\n");
  } else if (req.url === "/bad") {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("400 Bad Request - you sent something invalid\n");
  } else if (req.url === "/crash") {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("500 Internal Server Error - something broke on our end\n");
  } else {
    // Default: 404 for anything we don't recognise
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found - " + req.url + " does not exist\n");
  }
});

// Visit these to see each status code:
//   http://localhost:3000/
//   http://localhost:3000/created
//   http://localhost:3000/bad
//   http://localhost:3000/crash
//   http://localhost:3000/anything-else

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

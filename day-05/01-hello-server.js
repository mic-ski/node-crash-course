// 01-hello-server.js
// The simplest possible HTTP server in Node.js
// Run: node day-05/01-hello-server.js
// Then open your browser at: http://localhost:3000

const http = require("http"); // Node built-in — no install needed

// http.createServer(callback) — creates a server
// The callback runs every time a request comes in
// Node passes two objects into it automatically:
//   req — the incoming Request (what the browser sent)
//   res — the outgoing Response (what we send back)

const server = http.createServer(function (req, res) {
  // res.writeHead(statusCode, headers)
  // 200 = OK (success)
  // "Content-Type" tells the browser what kind of data we're sending
  res.writeHead(200, { "Content-Type": "text/plain" });

  // res.end(body) — send the response body and close the connection
  res.end("Hello from Node.js!\n");
});

// server.listen(port, callback) — start listening for requests
// 3000 is a common development port (not a reserved port like 80/443)
server.listen(3000, function () {
  console.log("Server running at http://localhost:3000");
  console.log("Press Ctrl+C to stop.");
});

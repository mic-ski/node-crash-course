// 04-headers.js
// HTTP headers — key-value pairs sent with every request and response
// Headers describe the data: what type it is, how long it is, etc.
// Run: node day-05/04-headers.js

const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.url === "/html") {
    // Content-Type: text/html — browser renders this as a webpage
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello</h1><p>This is <strong>HTML</strong> from Node.js</p>");

  } else if (req.url === "/json") {
    // Content-Type: application/json — browser/client expects JSON data
    res.writeHead(200, { "Content-Type": "application/json" });
    // JSON.stringify() converts a JS object → JSON string
    res.end(JSON.stringify({ message: "Hello", status: "ok" }));

  } else if (req.url === "/custom") {
    // You can send multiple headers at once
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "X-Powered-By": "Node.js",      // custom header (X- prefix = unofficial)
      "Cache-Control": "no-cache",    // tell browser not to cache this
    });
    res.end("Response with custom headers - check DevTools > Network tab\n");

  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

// Tip: open browser DevTools → Network tab → click a request → see Headers section
// Visit:
//   http://localhost:3000/html
//   http://localhost:3000/json
//   http://localhost:3000/custom

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

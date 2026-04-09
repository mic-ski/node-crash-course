const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.url === "/text") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is plain text.");
  } else if (req.url === "/html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello</h1><p>This is an <em>HTML</em> page.</p>");
  } else if (req.url === "/json") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ language: "Node.js", day: 5 }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
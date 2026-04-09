const http = require("http"); // Node built-in — no install needed

function sendJSON(res, statusCode, data) {
  // Helper to avoid repeating the same writeHead + JSON.stringify every time
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const name = "Michal";
const date = new Date().toString();
const proc = process.version;

const server = http.createServer(function (req, res) {
  const method = req.method; // "GET", "POST", etc.
  const url = req.url; // "/", "/users", "/about", ...
  let statusCode; // will be set in each branch, then logged at the end

  // Route: GET /
  if (method === "GET" && url === "/") {
    statusCode = 200;
    res.writeHead(statusCode, { "Content-Type": "text/plain" });
    res.end("Home page\n");

  } else if (method === "GET" && url === "/hello") {
    statusCode = 200;
    res.writeHead(statusCode, { "Content-Type": "text/plain" });
    res.end("Hello, world\n");

  } else if (method === "GET" && url === "/info") {
    statusCode = 200;
    const data = {
      name: name,
      date: date,
      nodeVersion: proc,
    };
    sendJSON(res, statusCode, data);

  } else if (method === "GET" && url === "/number") {
    statusCode = 200;
    const number = Math.floor(Math.random() * 100) + 1;
    sendJSON(res, statusCode, { number: number });

  // No matching route — 404
  } else {
    statusCode = 404;
    res.writeHead(statusCode, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }

  // One log line covers every route
  console.log(new Date().toISOString() + " " + statusCode + " " + method + " " + url);
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

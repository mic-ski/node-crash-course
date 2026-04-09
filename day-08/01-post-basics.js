// 01-post-basics.js
// Run: node day-08/01-post-basics.js
//
// You cannot test POST routes in a browser URL bar — browsers only send GET.
// Use one of these instead:
//   Option A — curl (in a second terminal):
//     curl -X POST http://localhost:3000/echo -H "Content-Type: application/json" -d "{\"message\":\"hello\"}"
//   Option B — VS Code extension: "REST Client" or "Thunder Client"
//   Option C — Postman (free app)

const express = require("express");
const app = express();

// express.json() is middleware — it reads the raw request body and
// parses it from a JSON string into a JavaScript object, stored in req.body.
// WITHOUT this line, req.body is undefined.
app.use(express.json());

// GET route — for comparison (no body, responds normally)
app.get("/", function (req, res) {
  res.json({ message: "Send a POST to /echo" });
});

// POST route — reads the body the client sent
app.post("/echo", function (req, res) {
  console.log("Body received:", req.body); // the parsed object

  // Send it straight back so you can see what arrived
  res.json({
    received: req.body,
    typeOf: typeof req.body, // "object"
  });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

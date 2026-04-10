const express = require("express");
const app = express();
app.use(express.json());

app.post("/calc", function (req, res) {
  const { a, b, op } = req.body;

  if (a === undefined || b === undefined || !op) {
    return res.status(400).json({ error: "a, b, and op are required" });
  }

  let result;

  if (op === "add")           result = a + b;
  else if (op === "subtract") result = a - b;
  else if (op === "multiply") result = a * b;
  else return res.status(400).json({ error: "Unknown op" });

  res.json({ a, b, op, result });
});

app.listen(3000, function () {
  console.log('Try: POST /calc with { "a": 10, "b": 3, "op": "add" }');
});
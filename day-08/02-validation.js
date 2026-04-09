// 02-validation.js
// Run: node day-08/02-validation.js
//
// Test with curl:
//   Valid:    curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Alice\",\"age\":30}"
//   Missing:  curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Alice\"}"
//   Empty:    curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{}"

const express = require("express");
const app = express();

app.use(express.json()); // required — parses req.body

app.post("/users", function (req, res) {
  const { name, age } = req.body;
  // Destructuring: pulls name and age out of req.body
  // Same as: const name = req.body.name; const age = req.body.age;

  // Validate — check that required fields are present
  if (!name || !age) {
    return res.status(400).json({
      error: "Both name and age are required",
    });
    // return stops the function — res.json() below will NOT run
  }

  // Validate types — age should be a number
  if (typeof age !== "number") {
    return res.status(400).json({
      error: "age must be a number",
    });
  }

  // If we get here, data is valid — respond with 201 Created
  res.status(201).json({
    message: "User created",
    user: { name, age }, // shorthand for { name: name, age: age }
  });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
  console.log('POST /users with body: { "name": "Alice", "age": 30 }');
});

// 01-params.js
// Run: node day-07/01-params.js
// Try: http://localhost:3000/users/1
//      http://localhost:3000/users/42
//      http://localhost:3000/products/shoes

const express = require("express");
const app = express();

// :id is a URL parameter — a named placeholder in the path
// Whatever the user puts there is captured in req.params.id
app.get("/users/:id", function (req, res) {
  // req.params is an object — { id: "1" }
  // Note: the value is always a STRING even if it looks like a number
  const id = req.params.id;

  res.json({
    message: "You asked for user " + id,
    id: id,
    typeOf: typeof id, // "string"
  });
});

// Multiple params in one route
app.get("/teams/:team/players/:number", function (req, res) {
  // req.params = { team: "lakers", number: "23" }
  res.json(req.params);
});

// Multiple params in one route
app.get("/:team/:number", function (req, res) {
  res.json(req.params);
});


app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
  console.log("Try: /users/1  or  /teams/lakers/players/23");
});

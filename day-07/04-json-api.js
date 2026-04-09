// 04-json-api.js
// Run: node day-07/04-json-api.js
// A complete small API combining params, query strings, and good JSON design

const express = require("express");
const app = express();

const users = [
  { id: 1, name: "Alice",   role: "admin",  active: true  },
  { id: 2, name: "Bob",     role: "user",   active: true  },
  { id: 3, name: "Carol",   role: "user",   active: false },
  { id: 4, name: "Dave",    role: "admin",  active: true  },
];

// GET /users
// Optional query: ?role=admin  ?active=true
app.get("/users", function (req, res) {
  let result = users; // start with all users

  // Filter by role if provided
  if (req.query.role) {
    result = result.filter(u => u.role === req.query.role);
  }

  // Filter by active if provided — query values are strings, so compare to "true"
  if (req.query.active !== undefined) {
    const wantActive = req.query.active === "true"; // convert string → boolean
    result = result.filter(u => u.active === wantActive);
  }

  res.json(result);
});

// GET /users/:id — one user by ID
app.get("/users/:id", function (req, res) {
  const id = Number(req.params.id); // convert string → number
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `No user with id ${id}` });
  }

  res.json(user);
});

// GET /users/:id/role — just the role of one user
// More specific routes must come BEFORE less specific ones
app.get("/users/:id/role", function (req, res) {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `No user with id ${id}` });
  }

  res.json({ id: user.id, name: user.name, role: user.role });
});

// 404 catch-all
app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, function () {
  console.log("Users API at http://localhost:3000");
  console.log("Try:");
  console.log("  GET /users");
  console.log("  GET /users?role=admin");
  console.log("  GET /users?active=false");
  console.log("  GET /users/1");
  console.log("  GET /users/1/role");
  console.log("  GET /users/99  (404)");
});

// 03-get-and-post.js
// Run: node day-08/03-get-and-post.js
//
// GET all:   curl http://localhost:3000/notes
// POST new:  curl -X POST http://localhost:3000/notes -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"
// GET again: curl http://localhost:3000/notes   ← the new note should appear

const express = require("express");
const app = express();

app.use(express.json());

// In-memory store — data lives only while the server is running
// (Day 12 will show how to persist to a file)
let notes = [
  { id: 1, title: "Learn Node.js" },
  { id: 2, title: "Build an API" },
];

let nextId = 3; // simple counter to assign unique IDs

// GET /notes — return all notes
app.get("/notes", function (req, res) {
  res.json(notes);
});

// POST /notes — create a new note
app.post("/notes", function (req, res) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }

  // Build the new note object
  const newNote = {
    id: nextId,     // assign the current counter value
    title: title,
  };

  nextId++;             // increment for next time
  notes.push(newNote);  // add to the in-memory array

  res.status(201).json(newNote); // 201 = Created — send back the new note
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});

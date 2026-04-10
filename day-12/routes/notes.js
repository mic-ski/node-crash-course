// routes/notes.js
// CommonJS module — defines all routes for the /notes resource.
// server.js mounts this router at /notes, so every route here is relative to that.
//
// Express Router lets you group related routes into their own file
// instead of putting everything in server.js.

const express = require("express");
const router = express.Router(); // creates a mini-app for just these routes

const db = require("../data"); // load the in-memory data module

// ─── GET /notes ──────────────────────────────────────────────────────────────
// Returns all notes, OR filters by ?search=<query> if that query param is given.
//
// Examples:
//   GET /notes              → all notes
//   GET /notes?search=book  → notes whose title/content contains "book"
router.get("/", function (req, res) {
  const query = req.query.search; // string | undefined

  if (query) {
    // search= was provided — filter the list
    const results = db.search(query); // returns array
    return res.json({ count: results.length, notes: results });
  }

  // no query — return everything
  const all = db.getAll(); // returns array
  res.json({ count: all.length, notes: all });
});

// ─── GET /notes/:id ──────────────────────────────────────────────────────────
// Returns one note by its numeric id.
//
// Example:
//   GET /notes/2  → { id: 2, title: "Read a book", content: "..." }
router.get("/:id", function (req, res) {
  // req.params.id is always a STRING — "2", not 2
  const id = parseInt(req.params.id, 10); // convert to number; 10 = decimal base

  if (isNaN(id)) {
    // parseInt failed — user passed something like /notes/abc
    return res.status(400).json({ error: "id must be a number" });
  }

  const note = db.getById(id); // returns object or undefined

  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  res.json(note);
});

// ─── POST /notes ─────────────────────────────────────────────────────────────
// Creates a new note.  Body must be JSON: { "title": "...", "content": "..." }
//
// Example (curl):
//   curl -X POST http://localhost:3000/notes \
//     -H "Content-Type: application/json" \
//     -d "{\"title\":\"New note\",\"content\":\"Hello!\"}"
router.post("/", function (req, res) {
  const { title, content } = req.body; // destructure from the parsed JSON body

  // Basic validation — both fields are required
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }

  const note = db.create(title, content); // returns the newly created note object
  res.status(201).json(note);
  // 201 Created — more accurate than 200 OK when something new was made
});

// ─── DELETE /notes/:id ───────────────────────────────────────────────────────
// Deletes a note by id.
//
// Example (curl):
//   curl -X DELETE http://localhost:3000/notes/1
router.delete("/:id", function (req, res) {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const deleted = db.remove(id); // returns true if removed, false if not found

  if (!deleted) {
    return res.status(404).json({ error: "Note not found" });
  }

  res.json({ message: "Note deleted", id });
});

module.exports = router; // export the router so server.js can mount it

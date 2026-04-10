// server.js — Notes API entry point
// Run:  node day-12/server.js
// Or:   npm start  (from inside day-12/)
//
// This file sets up Express, wires up middleware and routes, and starts listening.

const express = require("express");
const notesRouter = require("./routes/notes"); // our route module

const app = express();
const PORT = 3000;

// ─── Middleware ───────────────────────────────────────────────────────────────
// express.json() parses incoming JSON bodies and puts the result in req.body.
// Must be registered BEFORE any routes that need req.body.
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────────────────────────
// Mount the notes router at /notes.
// Every route defined in routes/notes.js becomes /notes + <that route>.
//   router.get("/")     → GET  /notes
//   router.get("/:id")  → GET  /notes/:id
//   router.post("/")    → POST /notes
//   router.delete("/:id")→ DELETE /notes/:id
app.use("/notes", notesRouter);

// ─── Root route ──────────────────────────────────────────────────────────────
app.get("/", function (req, res) {
  res.json({
    message: "Notes API — Day 12",
    endpoints: {
      "GET  /notes":           "List all notes",
      "GET  /notes?search=x":  "Search notes by keyword",
      "GET  /notes/:id":       "Get one note by id",
      "POST /notes":           "Create a note  { title, content }",
      "DELETE /notes/:id":     "Delete a note by id",
    },
  });
});

// ─── 404 catch-all ───────────────────────────────────────────────────────────
// Any request that didn't match a route above lands here.
app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

// ─── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, function () {
  console.log("Notes API running on http://localhost:" + PORT);
  console.log("Visit http://localhost:" + PORT + " for a list of endpoints.");
});

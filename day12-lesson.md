# Day 12 — Mini Project: Notes API

**Day goal:** Build a small but complete backend API from scratch, using everything from the course — Express, routes, params, query strings, POST, JSON, in-memory data, and multiple files with CommonJS modules.

**How it fits the bigger picture:**  
This is the final day. Nothing new is introduced — this is about putting it all together into one working project you can run, test, and extend. By the end you will have a real HTTP API with five endpoints and a multi-file structure.

---

## 1. What We're Building

A **Notes API** — a backend that stores short notes in memory and lets you:

| Method | URL | What it does |
|---|---|---|
| GET | `/notes` | List all notes |
| GET | `/notes?search=x` | Filter notes by keyword |
| GET | `/notes/:id` | Get one note by id |
| POST | `/notes` | Create a new note |
| DELETE | `/notes/:id` | Delete a note by id |

Each note is a plain object:
```json
{ "id": 1, "title": "Buy groceries", "content": "Milk, eggs, bread" }
```

The data lives in a JavaScript array while the server runs — no database needed.

---

## 2. Project Structure

```
day-12/
  server.js        ← entry point — sets up Express, mounts routes
  data.js          ← in-memory data store (the notes array + helper functions)
  routes/
    notes.js       ← all route handlers for /notes
  package.json
```

This is the standard three-layer pattern you'll see in real projects:
- **server.js** — wires things together
- **routes/** — what to do for each URL
- **data.js** — where the data lives and how to access it

---

## 3. The Data Layer — `data.js`

This file owns the notes array and exposes functions to work with it.  
Route handlers never touch the array directly — they call these functions.

**Run:** `node day-12/server.js` (data.js is loaded automatically)

```js
// data.js
let notes = [
  { id: 1, title: "Buy groceries",   content: "Milk, eggs, bread" },
  { id: 2, title: "Read a book",     content: "Finish The Pragmatic Programmer" },
  { id: 3, title: "Exercise",        content: "30 minutes of walking" },
];
let nextId = 4;

function getAll()          { return notes; }

function getById(id) {
  return notes.find(note => note.id === id); // id is a number
}

function search(query) {
  const q = query.toLowerCase();
  return notes.filter(note =>
    note.title.toLowerCase().includes(q) ||
    note.content.toLowerCase().includes(q)
  );
}

function create(title, content) {
  const note = { id: nextId, title, content };
  nextId++;
  notes.push(note);
  return note;
}

function remove(id) {
  const index = notes.findIndex(note => note.id === id);
  if (index === -1) return false;
  notes.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, search, create, remove };
```

**New array methods used:**

| Method | What it does | Returns |
|---|---|---|
| `.find(fn)` | First item where fn returns true | item or `undefined` |
| `.filter(fn)` | All items where fn returns true | new array |
| `.findIndex(fn)` | Index of first match | number or `-1` |
| `.splice(i, 1)` | Remove 1 item at index `i` | mutates the array |
| `.includes(str)` | Does string contain this? | boolean |

---

## 4. The Routes — `routes/notes.js`

This file creates an Express Router and defines one handler per endpoint.

```js
// routes/notes.js
const express = require("express");
const router  = express.Router(); // mini Express app for just these routes
const db      = require("../data");

// GET /notes  or  GET /notes?search=keyword
router.get("/", function (req, res) {
  const query = req.query.search;          // string or undefined
  if (query) {
    const results = db.search(query);
    return res.json({ count: results.length, notes: results });
  }
  const all = db.getAll();
  res.json({ count: all.length, notes: all });
});

// GET /notes/:id
router.get("/:id", function (req, res) {
  const id = parseInt(req.params.id, 10);  // params are strings — convert!
  if (isNaN(id)) return res.status(400).json({ error: "id must be a number" });

  const note = db.getById(id);
  if (!note) return res.status(404).json({ error: "Note not found" });

  res.json(note);
});

// POST /notes  — body: { "title": "...", "content": "..." }
router.post("/", function (req, res) {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }
  const note = db.create(title, content);
  res.status(201).json(note);              // 201 Created
});

// DELETE /notes/:id
router.delete("/:id", function (req, res) {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "id must be a number" });

  const deleted = db.remove(id);
  if (!deleted) return res.status(404).json({ error: "Note not found" });

  res.json({ message: "Note deleted", id });
});

module.exports = router;
```

---

## 5. The Entry Point — `server.js`

```js
// server.js
const express     = require("express");
const notesRouter = require("./routes/notes");

const app  = express();
const PORT = 3000;

app.use(express.json());          // parse JSON bodies → req.body
app.use("/notes", notesRouter);   // mount router: /notes + each route inside

app.get("/", function (req, res) {
  res.json({ message: "Notes API", endpoints: { ... } });
});

// 404 catch-all — must come last
app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, function () {
  console.log("Notes API running on http://localhost:" + PORT);
});
```

**Key concept — `app.use("/notes", notesRouter)`:**  
Express strips `/notes` from the URL before handing it to the router.  
So `GET /notes/2` arrives at the router as `GET /2`, matching `router.get("/:id")`.

---

## 6. Running the Project

```bash
cd day-12
npm start
# or: node server.js
```

Visit `http://localhost:3000` in your browser to see the endpoint list.

---

## 7. Testing All Endpoints

### GET all notes
```bash
curl http://localhost:3000/notes
```
```json
{ "count": 3, "notes": [ ... ] }
```

### GET with search
```bash
curl "http://localhost:3000/notes?search=book"
```
```json
{ "count": 1, "notes": [{ "id": 2, "title": "Read a book", ... }] }
```

### GET one note
```bash
curl http://localhost:3000/notes/2
```
```json
{ "id": 2, "title": "Read a book", "content": "Finish The Pragmatic Programmer" }
```

### POST — create a note
```bash
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"My note\",\"content\":\"Hello!\"}"
```
```json
{ "id": 4, "title": "My note", "content": "Hello!" }
```

### DELETE a note
```bash
curl -X DELETE http://localhost:3000/notes/1
```
```json
{ "message": "Note deleted", "id": 1 }
```

### Error cases
```bash
curl http://localhost:3000/notes/99     # 404: Note not found
curl http://localhost:3000/notes/abc    # 400: id must be a number
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"no content\"}"       # 400: title and content are required
```

---

## 8. Concepts from Each Day — Where They Appear

| Day | Concept | Where in this project |
|---|---|---|
| Day 1 | arrays, objects, functions | `data.js` — notes array, note objects, helper functions |
| Day 2 | `require` / `module.exports` | every file — `data.js`, `routes/notes.js`, `server.js` |
| Day 4 | sync code, callbacks | `app.listen(PORT, callback)` |
| Day 6 | Express, `app.use`, `res.json` | `server.js` setup |
| Day 7 | `req.params`, `req.query` | `GET /notes/:id`, `GET /notes?search=` |
| Day 8 | `express.json()`, `req.body` | `POST /notes` |
| Day 9 | `package.json`, npm scripts | `npm start` |
| Day 10 | error handling, status codes | `400`, `404` responses with messages |
| Day 11 | CommonJS modules | all `require()` / `module.exports` calls |

---

## 9. Exercises

**Exercise 1**  
Add a `GET /notes/count` route that returns just the total number of notes:
```json
{ "count": 3 }
```
Hint: add it to `routes/notes.js`. Watch out — where does it need to go relative to `/:id`?

**Exercise 2**  
Add basic validation to `POST /notes`: reject requests where `title` is shorter than 3 characters. Return a `400` with a helpful message.

**Exercise 3**  
Add a `PUT /notes/:id` route that updates an existing note's title and/or content.  
- If the note doesn't exist, return `404`.  
- Only update the fields that were actually sent in the body.  
- Return the updated note.

**Exercise 4 (bonus)**  
Make the data persistent across restarts using `fs`.  
- On startup, read notes from a `notes.json` file (if it exists).  
- After every `create` or `remove`, write the updated array back to `notes.json`.  
- Hint: look back at Day 3 for `fs.readFileSync` / `fs.writeFileSync` and `JSON.parse` / `JSON.stringify`.

---

## 10. Solutions

**Exercise 1 — count route (must go BEFORE `/:id`):**
```js
// routes/notes.js — add before router.get("/:id", ...)
router.get("/count", function (req, res) {
  res.json({ count: db.getAll().length });
});
```
> It must come before `/:id` because Express matches routes in order —
> `/count` would be captured by `/:id` (with `id = "count"`) if it comes after.

**Exercise 2 — title length validation:**
```js
router.post("/", function (req, res) {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }
  if (title.length < 3) {
    return res.status(400).json({ error: "title must be at least 3 characters" });
  }
  const note = db.create(title, content);
  res.status(201).json(note);
});
```

**Exercise 3 — update route, add to `data.js` and `routes/notes.js`:**

In `data.js`:
```js
function update(id, fields) {
  const note = notes.find(n => n.id === id);
  if (!note) return null;
  if (fields.title)   note.title   = fields.title;
  if (fields.content) note.content = fields.content;
  return note;
}
// add "update" to module.exports
```

In `routes/notes.js`:
```js
router.put("/:id", function (req, res) {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ error: "id must be a number" });

  const updated = db.update(id, req.body);
  if (!updated) return res.status(404).json({ error: "Note not found" });

  res.json(updated);
});
```

**Exercise 4 — file persistence, in `data.js`:**
```js
const fs   = require("fs");
const path = require("path");
const FILE = path.join(__dirname, "notes.json");

// load on startup
let notes = [];
try {
  notes = JSON.parse(fs.readFileSync(FILE, "utf8"));
} catch (err) {
  // file doesn't exist yet — start with defaults
  notes = [ { id: 1, title: "Buy groceries", content: "Milk, eggs, bread" } ];
}
let nextId = notes.reduce((max, n) => Math.max(max, n.id), 0) + 1;

function save() {
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
}

// call save() at the end of create() and remove()
```

---

## 11. Recap

You built a working five-endpoint REST API in Node.js using:

- **Express** for routing and middleware
- **Express Router** to split routes into a separate file
- **CommonJS modules** to share code across files
- **`req.params`** for URL segments (`/notes/:id`)
- **`req.query`** for query strings (`?search=book`)
- **`req.body`** + `express.json()` for POST request bodies
- **HTTP status codes** — `200`, `201`, `400`, `404`
- **In-memory data** with array methods: `find`, `filter`, `findIndex`, `splice`

That's the 12-day course complete. You now have enough Node.js and JavaScript to follow a real backend course confidently — you know how servers work, how routes are structured, how data flows from client to server and back, and how projects are organised.

---

## 12. Q&A

*Questions from this lesson will appear here.*

// data.js
// CommonJS module — exports the in-memory notes store.
// "In-memory" means the data lives in a JavaScript array while the server runs.
// It resets to this default list every time you restart the server.
// (Day 12 bonus: you could swap this for fs + a JSON file to make it persistent.)

// Each note is a plain object with three fields:
//   id      — number, unique identifier
//   title   — string
//   content — string
let notes = [
  { id: 1, title: "Buy groceries",   content: "Milk, eggs, bread" },
  { id: 2, title: "Read a book",     content: "Finish The Pragmatic Programmer" },
  { id: 3, title: "Exercise",        content: "30 minutes of walking" },
];

// nextId tracks the next id to assign when a new note is created.
// This avoids repeating ids even after deletions.
let nextId = 4; // number

// --- exported functions ---
// Each function is a small operation on the notes array.
// routes/notes.js uses these instead of touching the array directly.

function getAll() {
  return notes; // returns the full array
}

function getById(id) {
  // Array.find() returns the first item that passes the test, or undefined
  return notes.find(function (note) {
    return note.id === id; // id is a number — must match exactly
  });
}

function search(query) {
  // query is a lowercase string — filter notes where title OR content contains it
  const q = query.toLowerCase(); // string
  return notes.filter(function (note) {
    return (
      note.title.toLowerCase().includes(q) ||
      note.content.toLowerCase().includes(q)
    );
  });
}

function create(title, content) {
  const note = { id: nextId, title, content }; // build the new object
  nextId++;          // increment so next note gets a different id
  notes.push(note);  // add to the array
  return note;       // return the created note so the route can send it back
}

function remove(id) {
  const index = notes.findIndex(function (note) {
    return note.id === id;
  });
  if (index === -1) return false;   // not found — signal failure
  notes.splice(index, 1);           // remove 1 item at that index
  return true;                      // signal success
}

module.exports = { getAll, getById, search, create, remove };

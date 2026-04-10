# Day 8 — POST Requests and Request Bodies

**Day goal:** Send data *to* the server using POST requests, read it from `req.body` using `express.json()`, validate it, and combine GET + POST into a working in-memory API.

**How it fits the bigger picture:**  
Days 6 and 7 handled GET requests — reading data. Today you handle POST requests — creating data. Together, GET and POST cover the two most common operations in any API. Day 12's mini project will use everything from Days 6–8.

---

## 1. GET vs POST

Both are HTTP methods, but they have different jobs.

| | GET | POST |
|---|---|---|
| Purpose | Read / retrieve data | Send / create data |
| Data location | URL (params or query string) | Request **body** |
| Can have a body? | No | Yes |
| Visible in URL? | Yes | No |
| Example | `GET /users/1` | `POST /users` with `{ name: "Alice" }` |

> **Analogy:** GET is like asking a librarian for a book. POST is like handing the librarian a new book to add to the collection.

---

## 2. Testing POST Requests

You cannot test POST requests in a browser's URL bar — browsers only send GET when you type a URL.

**Options (pick one):**

**Option A — curl** (already on your machine):
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"hello\"}"
```

**Option B — VS Code extension:**  
Install **Thunder Client** (or REST Client) from the VS Code extensions panel. Both give you a simple UI to send any HTTP request.

**Option C — Postman:**  
Free desktop app at postman.com — good GUI for testing APIs.

For the examples below, `curl` commands are shown. You can use whichever tool you prefer.

---

## 3. `express.json()` and `req.body`

When a client sends a POST request with a JSON body, the data arrives as raw text. Express does not parse it automatically — you must tell it to.

`express.json()` is **middleware** — a function that runs on every request before your route handlers. It reads the raw body, parses it as JSON, and puts the result in `req.body`.

```
Client sends:    POST /echo   body: '{"message":"hello"}'
                                          ↓
                          express.json() parses it
                                          ↓
req.body ===  { message: "hello" }   ← plain JS object
```

**Run:** `node day-08/01-post-basics.js`

```js
// 01-post-basics.js
const express = require("express");
const app = express();

// This one line enables req.body for ALL routes below it
app.use(express.json());

app.get("/", function (req, res) {
  res.json({ message: "Send a POST to /echo" });
});

app.post("/echo", function (req, res) {
  console.log("Body received:", req.body); // the parsed object

  res.json({
    received: req.body,
    typeOf: typeof req.body, // "object"
  });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Test it:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alice\",\"age\":30}"
```

**What you get back:**
```json
{
  "received": { "name": "Alice", "age": 30 },
  "typeOf": "object"
}
```

**Syntax notes:**
- `app.use(express.json())` — must come **before** your routes, or `req.body` will be `undefined`
- `app.post(path, fn)` — like `app.get()` but for POST requests
- `req.body` — the parsed JSON object sent by the client

---

## 4. Validating the Body

You should always check that the body contains what you expect before using it.

**Run:** `node day-08/02-validation.js`

```js
// 02-validation.js (partial)
const express = require("express");
const app = express();
app.use(express.json());

app.post("/users", function (req, res) {
  const { name, age } = req.body;
  // Destructuring — pulls values out of an object:
  // const name = req.body.name;
  // const age  = req.body.age;

  // Check required fields are present
  if (!name || !age) {
    return res.status(400).json({ error: "Both name and age are required" });
  }

  // Check types
  if (typeof age !== "number") {
    return res.status(400).json({ error: "age must be a number" });
  }

  // All good — respond 201 Created
  res.status(201).json({
    message: "User created",
    user: { name, age },
  });
});
```

**Test — valid:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alice\",\"age\":30}"
```

**Test — missing field:**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Alice\"}"
```

**Syntax notes:**
- `const { name, age } = req.body` — destructuring an object
- `!name` — `true` if `name` is `undefined`, `null`, `""`, `0`, or `false`
- `return res.status(400).json(...)` — the `return` is important: it stops the function so the success response below doesn't also run

---

## 5. GET + POST Together

A typical API has GET (read) and POST (create) on the same resource path.

**Run:** `node day-08/03-get-and-post.js`

```js
// 03-get-and-post.js
const express = require("express");
const app = express();
app.use(express.json());

// In-memory store — resets every time the server restarts
let notes = [
  { id: 1, title: "Learn Node.js" },
  { id: 2, title: "Build an API"  },
];
let nextId = 3; // counter for unique IDs

// GET /notes — return all
app.get("/notes", function (req, res) {
  res.json(notes);
});

// POST /notes — add one
app.post("/notes", function (req, res) {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }

  const newNote = { id: nextId, title: title };
  nextId++;          // increment for next time
  notes.push(newNote);

  res.status(201).json(newNote); // send back the created note
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Try this sequence:**
```bash
# 1. See the starting data
curl http://localhost:3000/notes

# 2. Add a note
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Buy milk\"}"

# 3. See the updated list
curl http://localhost:3000/notes
```

The new note appears in step 3. This is how APIs work — POST adds to the server's state, GET reads it.

---

## 6. A Complete API — GET + POST + params

**Run:** `node day-08/04-full-api.js`

```js
// 04-full-api.js (partial)
let books = [
  { id: 1, title: "The Hobbit", author: "Tolkien" },
  { id: 2, title: "1984",       author: "Orwell"  },
];
let nextId = 3;

// GET /books
app.get("/books", function (req, res) {
  res.json(books);
});

// GET /books/:id
app.get("/books/:id", function (req, res) {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Not found" });
  res.json(book);
});

// POST /books
app.post("/books", function (req, res) {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: "title and author are required" });
  }

  const newBook = { id: nextId++, title, author };
  // nextId++  means: use the current value, THEN add 1
  books.push(newBook);
  res.status(201).json(newBook);
});
```

**Test:**
```bash
curl http://localhost:3000/books
curl http://localhost:3000/books/1
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Dune\",\"author\":\"Herbert\"}"
curl http://localhost:3000/books
```

---

## 7. Syntax Notes

| Syntax | What it means |
|---|---|
| `app.use(express.json())` | Middleware — parses JSON body into `req.body` for all routes |
| `app.post(path, fn)` | Handle POST requests at `path` |
| `req.body` | The parsed JSON object sent in the request body |
| `const { a, b } = obj` | Destructuring — shorthand for `const a = obj.a; const b = obj.b` |
| `{ name, age }` | Shorthand object literal — same as `{ name: name, age: age }` |
| `nextId++` | Use current value, then add 1 |
| `!value` | `true` if value is `undefined`, `null`, `""`, `0`, or `false` |
| `return res.json(...)` | Send response and stop the handler |
| `201` status | Standard code for "resource was created" |
| `400` status | Standard code for "bad request / invalid input" |

---

## 8. Exercises

**Exercise 1**  
Create `ex1.js`. Build an Express server with:
- `GET /messages` → returns an array of message objects (start with 2 hardcoded ones, each with `id` and `text`)
- `POST /messages` → creates a new message from `req.body.text`, returns it with `201`
- Return `400` if `text` is missing

**Exercise 2**  
Add input validation to your POST handler from Exercise 1:
- `text` must be a string
- `text` must not be empty (after trimming whitespace: `text.trim() === ""`)

Return a specific error message for each case.

**Exercise 3**  
Create `ex3.js` with a `POST /calc` route. The body should contain `{ "a": 10, "b": 3, "op": "add" }`. Return the result based on `op`:
- `"add"` → `a + b`
- `"subtract"` → `a - b`
- `"multiply"` → `a * b`
- Anything else → `400` with `{ "error": "Unknown op" }`

**Exercise 4**  
Add a `GET /messages/:id` route to your server from Exercise 1 that returns a single message by ID, or `404` if not found. Then POST a new message and immediately GET it by its ID.

---

## 9. Solutions

### Exercise 1

```js
// ex1.js
const express = require("express");
const app = express();
app.use(express.json());

let messages = [
  { id: 1, text: "Hello!" },
  { id: 2, text: "How are you?" },
];
let nextId = 3;

app.get("/messages", function (req, res) {
  res.json(messages);
});

app.post("/messages", function (req, res) {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "text is required" });
  }

  const newMessage = { id: nextId++, text };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 2

```js
// Replace the POST /messages handler:
app.post("/messages", function (req, res) {
  const { text } = req.body;

  if (text === undefined || text === null) {
    return res.status(400).json({ error: "text is required" });
  }

  if (typeof text !== "string") {
    return res.status(400).json({ error: "text must be a string" });
  }

  if (text.trim() === "") {
    return res.status(400).json({ error: "text must not be empty" });
  }

  const newMessage = { id: nextId++, text: text.trim() };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});
```

### Exercise 3

```js
// ex3.js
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
```

### Exercise 4

```js
// Add to ex1.js, before app.listen:
app.get("/messages/:id", function (req, res) {
  const id = Number(req.params.id);
  const message = messages.find(m => m.id === id);

  if (!message) {
    return res.status(404).json({ error: `No message with id ${id}` });
  }

  res.json(message);
});
```

---

## 10. Recap

| Concept | Summary |
|---|---|
| POST | HTTP method for sending data to the server |
| Request body | Where POST data lives — not in the URL |
| `express.json()` | Middleware that parses the JSON body into `req.body` |
| `req.body` | The parsed object from the request body |
| `app.post(path, fn)` | Register a handler for POST requests |
| Validation | Always check `req.body` fields before using them |
| `201 Created` | Correct status code when a resource is successfully created |
| `400 Bad Request` | Correct status code when the client sent invalid data |
| `nextId++` | Simple counter for assigning unique IDs |
| In-memory store | Data in a `let` array — works but resets on server restart |

**Next up — Day 9:** npm and `package.json` in depth — dependencies, scripts, `node_modules`, and how the package ecosystem works.

---

## 11. Q&A

**Q: GET means obtaining — is it the server who obtains data through params/query strings, or the client who obtains the response?**

It's the **client** doing the obtaining. GET is named from the client's point of view: "I want to GET something from the server."

- The client sends a GET request → it is asking to receive data
- The server receives that request → it looks up the data and sends it back
- The client gets the response → that's the "getting"

Params and query strings are just the client's way of saying *which* thing it wants to get — they travel inside the request, not the response.

So the flow is:

```
Client:  "GET /books/1"   →   (I want to obtain book with id 1)
Server:  looks up book 1  →   sends it back
Client:  receives the book ✓  (this is the "getting")
```

Short version: **the client GETs, the server serves.**

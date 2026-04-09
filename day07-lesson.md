# Day 7 — Params, Query Strings, and JSON APIs

**Day goal:** Use `req.params` to capture values from the URL path, `req.query` to read query string options, and combine both into a well-designed JSON API.

**How it fits the bigger picture:**  
Day 6 built routes with fixed paths like `/books`. Real APIs need dynamic routes — `/books/42` to get one book, `/books?genre=sci-fi` to filter. Today you learn both tools for that. Day 8 adds POST requests and request bodies to complete the picture.

---

## 1. URL Parameters — `req.params`

A **URL parameter** is a named placeholder in your route path. It captures whatever the user puts in that part of the URL.

```
Route:   /users/:id
URL:     /users/42
                ↑
         req.params.id === "42"
```

**Run:** `node day-07/01-params.js`  
Then visit `http://localhost:3000/users/1`, `http://localhost:3000/users/42`, etc.

```js
// 01-params.js
const express = require("express");
const app = express();

// :id is the placeholder — the colon marks it as a param
app.get("/users/:id", function (req, res) {
  const id = req.params.id; // always a STRING — "42", not 42

  res.json({
    message: "You asked for user " + id,
    id: id,
    typeOf: typeof id, // → "string"
  });
});

// You can have multiple params in one route
app.get("/teams/:team/players/:number", function (req, res) {
  // req.params = { team: "lakers", number: "23" }
  res.json(req.params);
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Syntax notes:**
- `:name` in a route path defines a param — the name after `:` becomes the key in `req.params`
- `req.params` is an object: `{ id: "42" }`
- The captured value is **always a string** — if you need a number, convert it: `Number(req.params.id)`

---

## 2. Query Strings — `req.query`

A **query string** is the part of the URL after `?`. It contains key=value pairs separated by `&`.

```
URL: /search?q=node&limit=5
              ↑          ↑
         req.query.q   req.query.limit
         === "node"    === "5"
```

Express parses query strings automatically — no extra code needed.

**Run:** `node day-07/02-query-strings.js`  
Try: `http://localhost:3000/search?q=node` and `http://localhost:3000/search?q=express&limit=5`

```js
// 02-query-strings.js (partial)
const express = require("express");
const app = express();

app.get("/search", function (req, res) {
  const q     = req.query.q;     // "node" or undefined if not given
  const limit = req.query.limit; // "5" (string) or undefined

  if (!q) {
    // Return early if required param is missing
    return res.status(400).json({ error: "Missing required query param: q" });
  }

  res.json({
    searchTerm: q,
    limit: limit || "no limit set", // || provides a default when value is undefined
  });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Syntax notes:**
- `req.query` is an object: `{ q: "node", limit: "5" }`
- All values are **strings** — convert when needed: `Number(req.query.limit)`
- If a key isn't in the URL, `req.query.key` is `undefined`
- `return res.json(...)` — the `return` stops the function so nothing runs after it

---

## 3. `req.params` vs `req.query` — When to Use Which

This is one of the most common beginner questions.

| | `req.params` | `req.query` |
|---|---|---|
| Where in URL | Part of the path: `/users/42` | After `?`: `/users?role=admin` |
| Purpose | Identify **which** resource | Filter, sort, or configure **how** |
| Required? | Yes — the URL won't match without it | No — optional by nature |
| Example | `/books/3` (get book 3) | `/books?genre=sci-fi` (filter books) |

**Mental model:**
- Use **params** for identity: "give me *this specific* thing"
- Use **query** for options: "give me things *with these filters*"

**Run:** `node day-07/03-params-vs-query.js`

```js
// 03-params-vs-query.js (partial)
const books = [
  { id: 1, title: "The Hobbit",  genre: "fantasy" },
  { id: 2, title: "1984",        genre: "dystopia" },
  { id: 3, title: "Dune",        genre: "sci-fi"   },
  { id: 4, title: "Neuromancer", genre: "sci-fi"   },
];

// Query string — optional filter
app.get("/books", function (req, res) {
  const genre = req.query.genre; // may be undefined

  if (genre) {
    const filtered = books.filter(b => b.genre === genre);
    return res.json(filtered);
  }

  res.json(books); // no filter — return all
});

// URL param — required, identifies one specific book
app.get("/books/:id", function (req, res) {
  const id = Number(req.params.id); // convert string → number for comparison

  const book = books.find(b => b.id === id);
  // find() returns the first match, or undefined if nothing matched

  if (!book) {
    return res.status(404).json({ error: `Book with id ${id} not found` });
  }

  res.json(book);
});
```

**New methods:**
- `arr.filter(fn)` — returns a **new array** of items where `fn` returns `true`
- `arr.find(fn)` — returns the **first item** where `fn` returns `true`, or `undefined`

> **Python analogy:**  
> `arr.filter(fn)` ≈ `[x for x in arr if fn(x)]`  
> `arr.find(fn)` ≈ `next((x for x in arr if fn(x)), None)`

---

## 4. A Complete JSON API

Combining params, query strings, filtering, and good 404 handling.

**Run:** `node day-07/04-json-api.js`

```js
// 04-json-api.js
const express = require("express");
const app = express();

const users = [
  { id: 1, name: "Alice", role: "admin", active: true  },
  { id: 2, name: "Bob",   role: "user",  active: true  },
  { id: 3, name: "Carol", role: "user",  active: false },
  { id: 4, name: "Dave",  role: "admin", active: true  },
];

// GET /users  — with optional ?role= and ?active= filters
app.get("/users", function (req, res) {
  let result = users;

  if (req.query.role) {
    result = result.filter(u => u.role === req.query.role);
  }

  if (req.query.active !== undefined) {
    const wantActive = req.query.active === "true"; // string → boolean
    result = result.filter(u => u.active === wantActive);
  }

  res.json(result);
});

// GET /users/:id  — one user
app.get("/users/:id", function (req, res) {
  const id = Number(req.params.id);
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `No user with id ${id}` });
  }

  res.json(user);
});

app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, function () { console.log("Server at http://localhost:3000"); });
```

**Try these URLs:**
```
GET /users
GET /users?role=admin
GET /users?active=false
GET /users/1
GET /users/99        ← 404
```

---

## 5. Simple API Design Rules

When you design a JSON API, follow these conventions — they are what every developer expects.

| Rule | Example |
|---|---|
| Use nouns for resources, not verbs | `/users` not `/getUsers` |
| Use URL params for identity | `/users/42` |
| Use query strings for filters | `/users?role=admin` |
| Return `404` when something isn't found | `{ error: "Not found" }` |
| Return `400` when the request is invalid | `{ error: "Missing param: q" }` |
| Always respond with JSON from a JSON API | Don't mix `res.send("text")` and `res.json()` |

---

## 6. Syntax Notes

| Syntax | What it means |
|---|---|
| `/users/:id` | Route with a URL param named `id` |
| `req.params.id` | The captured value — always a string |
| `req.query.name` | A query string value — always a string, or `undefined` |
| `Number(str)` | Convert a string to a number: `Number("42")` → `42` |
| `arr.filter(fn)` | New array of items where `fn(item)` is `true` |
| `arr.find(fn)` | First item where `fn(item)` is `true`, or `undefined` |
| `value \|\| default` | Use `default` if `value` is `undefined`, `null`, `0`, or `""` |
| `return res.json(...)` | Send response AND stop the function — nothing runs after |

---

## 7. Exercises

**Exercise 1**  
Create `ex1.js` with an array of at least 4 countries (each with `id`, `name`, `continent`). Add these routes:
- `GET /countries` → return all countries
- `GET /countries/:id` → return one country, or `404` if not found

**Exercise 2**  
Add an optional `?continent=` query string to `GET /countries` so that:
- `GET /countries?continent=Europe` returns only European countries
- `GET /countries` (no query) returns all of them

**Exercise 3**  
Create `ex3.js` with a `GET /calc` route that reads two query params `a` and `b`, and returns:
```json
{ "a": 10, "b": 3, "sum": 13, "product": 30 }
```
If either `a` or `b` is missing, return `400` with `{ "error": "Params a and b are required" }`.  
Remember to convert them from strings to numbers.

**Exercise 4**  
Add a `GET /countries/:id/continent` route to your server from Exercise 1 that returns just the country's name and continent — not the full object:
```json
{ "name": "France", "continent": "Europe" }
```

---

## 8. Solutions

### Exercise 1

```js
// ex1.js
const express = require("express");
const app = express();

const countries = [
  { id: 1, name: "France",  continent: "Europe"  },
  { id: 2, name: "Brazil",  continent: "Americas" },
  { id: 3, name: "Japan",   continent: "Asia"    },
  { id: 4, name: "Germany", continent: "Europe"  },
];

app.get("/countries", function (req, res) {
  res.json(countries);
});

app.get("/countries/:id", function (req, res) {
  const id = Number(req.params.id);
  const country = countries.find(c => c.id === id);

  if (!country) {
    return res.status(404).json({ error: `No country with id ${id}` });
  }

  res.json(country);
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 2

```js
// Replace the GET /countries handler in ex1.js:
app.get("/countries", function (req, res) {
  const continent = req.query.continent;

  if (continent) {
    const filtered = countries.filter(c => c.continent === continent);
    return res.json(filtered);
  }

  res.json(countries);
});
```

### Exercise 3

```js
// ex3.js
const express = require("express");
const app = express();

app.get("/calc", function (req, res) {
  if (req.query.a === undefined || req.query.b === undefined) {
    return res.status(400).json({ error: "Params a and b are required" });
  }

  const a = Number(req.query.a);
  const b = Number(req.query.b);

  res.json({ a, b, sum: a + b, product: a * b });
  // { a, b } is shorthand for { a: a, b: b } when key and variable name match
});

app.listen(3000, function () {
  console.log("Try: /calc?a=10&b=3");
});
```

### Exercise 4

```js
// Add to ex1.js, BEFORE the /:id route:
app.get("/countries/:id/continent", function (req, res) {
  const id = Number(req.params.id);
  const country = countries.find(c => c.id === id);

  if (!country) {
    return res.status(404).json({ error: `No country with id ${id}` });
  }

  res.json({ name: country.name, continent: country.continent });
});
```

> **Important:** Put `/countries/:id/continent` **before** `/countries/:id`. Express matches routes top to bottom — if `/:id` came first, visiting `/countries/1/continent` would match `/:id` with `id = "1/continent"` and fail.

---

## 9. Recap

| Concept | Summary |
|---|---|
| `req.params` | Captures named segments from the URL path — always strings |
| `req.query` | Captures key=value pairs after `?` — always strings, always optional |
| `Number(str)` | Converts a string param/query to a number for comparison |
| `arr.filter(fn)` | Returns a new array of matching items |
| `arr.find(fn)` | Returns the first matching item, or `undefined` |
| `return res.json(...)` | Sends response and exits the handler |
| URL params | For identity — which specific resource |
| Query strings | For options — how to filter or shape the response |

**Next up — Day 8:** POST requests — sending data *to* the server in a request body, using `express.json()` and `req.body`.

---

## 10. Q&A

*(Questions from the lesson will be added here.)*

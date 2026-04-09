# Day 6 — Express Basics

**Day goal:** Install and use Express to build a cleaner HTTP server — replacing the raw `http` module with `app.get()`, `res.send()`, and `res.json()`.

**How it fits the bigger picture:**  
Day 5 built an HTTP server by hand. It worked, but every route needed manual `if/else` checks, and you had to write `res.writeHead()` + `JSON.stringify()` everywhere. Express is a thin framework that wraps Node's `http` module and removes that boilerplate. Days 7 and 8 build directly on today's Express foundation.

---

## 1. What Is Express?

Express is an **npm package** (a third-party library) that gives you:
- `app.get()`, `app.post()`, etc. — route handlers per method + path
- `res.send()` — send a response without manually setting headers
- `res.json()` — send JSON and auto-set `Content-Type: application/json`
- A clean `404` fallback with `app.use()`

It doesn't replace Node — it wraps Node's `http` module. Under the hood, Express still creates the same server you built on Day 5.

---

## 2. Setting Up — npm

Before using Express you need to install it. Express is not built into Node, so you download it from **npm** (Node Package Manager).

> **Day 9** covers npm in depth. For now, just follow these steps.

**One-time setup — run these commands in your terminal:**

```bash
cd day-06
npm install
```

`npm install` reads `package.json` (already in `day-06/`) and downloads Express into a `node_modules` folder.

After this, you can `require("express")` in any file inside `day-06/`.

> **What is `node_modules`?** A folder where npm puts downloaded packages. Never edit it manually. It is not committed to git (it is in `.gitignore`).

---

## 3. Your First Express Server

**Run:** `node day-06/01-hello-express.js`  
Then open `http://localhost:3000` in your browser.

```js
// 01-hello-express.js
const express = require("express"); // load Express

const app = express(); // app is your server object

// app.get(path, handler) — handle GET requests at this path
app.get("/", function (req, res) {
  res.send("Hello from Express!"); // send a plain text response
});

app.listen(3000, function () {
  console.log("Server running at http://localhost:3000");
});
```

**Compare with Day 5:**

| Day 5 (raw `http`) | Day 6 (Express) |
|---|---|
| `http.createServer(fn)` | `express()` + `app.listen()` |
| `if (req.url === "/" && req.method === "GET")` | `app.get("/", fn)` |
| `res.writeHead(200, { "Content-Type": "..." })` | handled automatically |
| `res.end(body)` | `res.send(body)` or `res.json(data)` |

Same concept — much less repetition.

---

## 4. Multiple Routes

Instead of one big `if/else` chain, each route gets its own `app.get()` call.

**Run:** `node day-06/02-multiple-routes.js`

```js
// 02-multiple-routes.js
const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.send("Home page");
});

app.get("/about", function (req, res) {
  res.send("About page");
});

// res.json() sends JSON + sets Content-Type automatically
app.get("/status", function (req, res) {
  res.json({ ok: true, message: "Server is running" });
});

// app.use() with no path — catches anything that didn't match above
// This is the 404 handler
app.use(function (req, res) {
  res.status(404).send("404 — Page not found");
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Syntax notes:**
- `app.get(path, fn)` — `fn` only runs when the URL matches `path`
- `app.use(fn)` — runs for any request (when placed at the bottom, it's your 404 catch-all)
- `res.status(404).send(...)` — chain `.status()` before `.send()` or `.json()` to set the code

Express checks routes **top to bottom** and stops at the first match.

---

## 5. `req` and `res` in Express

`req` and `res` are the same idea as Day 5, but Express adds extra properties and methods.

**Run:** `node day-06/03-req-res.js`

```js
// 03-req-res.js (partial)
const express = require("express");
const app = express();

app.get("/inspect", function (req, res) {
  console.log("Method:", req.method);   // "GET"
  console.log("URL:", req.url);         // "/inspect"
  console.log("Path:", req.path);       // "/inspect"
  console.log("Headers:", req.headers); // object with all headers

  res.send("Check your terminal");
});

// res methods
app.get("/demo-json", function (req, res) {
  res.json({ name: "Alice", age: 30 }); // sets Content-Type: application/json
});

app.get("/demo-status", function (req, res) {
  res.status(201).json({ message: "Created" }); // set status code + send JSON
});
```

**Key `req` properties:**

| Property | What it holds |
|---|---|
| `req.method` | HTTP method: `"GET"`, `"POST"`, etc. |
| `req.url` | Full URL path including query string |
| `req.path` | Just the path (no query string) |
| `req.headers` | Object of all request headers |

**Key `res` methods:**

| Method | What it does |
|---|---|
| `res.send(text)` | Send text or HTML — sets `Content-Type: text/html` |
| `res.json(obj)` | Send JSON — sets `Content-Type: application/json` |
| `res.status(code)` | Set the status code — chain before `.send()` or `.json()` |

---

## 6. A Small JSON API

This is what a real Express API looks like — in-memory data, multiple routes, JSON responses.

**Run:** `node day-06/04-json-api.js`

```js
// 04-json-api.js
const express = require("express");
const app = express();

const books = [
  { id: 1, title: "The Hobbit", author: "Tolkien",  year: 1937 },
  { id: 2, title: "1984",       author: "Orwell",   year: 1949 },
  { id: 3, title: "Dune",       author: "Herbert",  year: 1965 },
];

app.get("/books", function (req, res) {
  res.json(books); // sends the whole array as JSON
});

app.get("/books/count", function (req, res) {
  res.json({ count: books.length });
});

app.get("/info", function (req, res) {
  res.json({
    name: "Books API",
    totalBooks: books.length,
    nodeVersion: process.version,
    timestamp: new Date().toISOString(),
  });
});

app.use(function (req, res) {
  res.status(404).json({ error: "Route not found" });
});

app.listen(3000, function () {
  console.log("Books API at http://localhost:3000");
});
```

Visit `http://localhost:3000/books` — you get back a JSON array. This is the same pattern used by real APIs.

---

## 7. Syntax Notes

| Syntax | What it means |
|---|---|
| `require("express")` | Load the Express package (from `node_modules`) |
| `express()` | Create an Express application object |
| `app.get(path, fn)` | Register a handler for GET requests at `path` |
| `app.use(fn)` | Register a handler for all requests (catch-all) |
| `app.listen(port, fn)` | Start the server on `port` |
| `res.send(text)` | Send a text/HTML response |
| `res.json(obj)` | Send a JSON response |
| `res.status(code)` | Set the HTTP status code (chain before send/json) |
| `req.method` | The HTTP method as a string |
| `req.path` | The URL path as a string |

---

## 8. Exercises

**Exercise 1**  
Create a new file `ex1.js` in `day-06/`. Build an Express server on port `3000` with three routes:
- `GET /` → responds with `"Welcome!"`
- `GET /hello` → responds with `"Hello, world!"`
- Any other URL → responds with `404` status and `"Not found"`

**Exercise 2**  
Add a `GET /me` route to your server from Exercise 1 that responds with a JSON object containing your name, your favourite language, and today's date (`new Date().toDateString()`).

**Exercise 3**  
Create a file `ex3.js` with an array of at least 4 products (each with `id`, `name`, `price`). Add two routes:
- `GET /products` → returns the full array as JSON
- `GET /products/cheap` → returns only products with `price < 50` as JSON

Hint: use `array.filter()` — `arr.filter(item => item.price < 50)`.

**Exercise 4**  
Add logging to the server from Exercise 3. At the top of every request handler, log:  
`GET /products — 200`  
Hint: you can use `app.use()` placed *before* your routes as a logger that calls `next()`:
```js
app.use(function (req, res, next) {
  console.log(req.method, req.path);
  next(); // pass control to the next matching route
});
```

---

## 9. Solutions

### Exercise 1

```js
// ex1.js
const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.send("Welcome!");
});

app.get("/hello", function (req, res) {
  res.send("Hello, world!");
});

app.use(function (req, res) {
  res.status(404).send("Not found");
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 2

```js
// Add inside ex1.js, before the app.use() catch-all:
app.get("/me", function (req, res) {
  res.json({
    name: "Alice",
    favouriteLanguage: "JavaScript",
    date: new Date().toDateString(),
  });
});
```

### Exercise 3

```js
// ex3.js
const express = require("express");
const app = express();

const products = [
  { id: 1, name: "Notebook",   price: 8 },
  { id: 2, name: "Laptop",     price: 999 },
  { id: 3, name: "USB cable",  price: 12 },
  { id: 4, name: "Monitor",    price: 250 },
];

app.get("/products", function (req, res) {
  res.json(products);
});

app.get("/products/cheap", function (req, res) {
  const cheap = products.filter(item => item.price < 50);
  // filter() returns a new array containing only items where the condition is true
  res.json(cheap);
});

app.use(function (req, res) {
  res.status(404).json({ error: "Not found" });
});

app.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 4

```js
// Add at the top of ex3.js, BEFORE the route handlers:
app.use(function (req, res, next) {
  console.log(req.method, req.path);
  next(); // IMPORTANT: call next() so Express continues to the matching route
});
```

`next` is a function Express passes in — calling it tells Express "I'm done here, keep going to the next handler."

---

## 10. Recap

| Concept | Summary |
|---|---|
| Express | npm package that wraps Node's `http` module with cleaner routing |
| `npm install` | Downloads packages listed in `package.json` into `node_modules` |
| `express()` | Creates the application object |
| `app.get(path, fn)` | Handles GET requests at a specific path |
| `app.use(fn)` | Runs for any unmatched request — use at the bottom for 404 |
| `app.listen(port)` | Starts the server |
| `res.send()` | Sends text or HTML |
| `res.json()` | Sends JSON — sets Content-Type automatically |
| `res.status(code)` | Sets the HTTP status code — chain before send/json |
| `next()` | Passes control to the next handler (used in middleware) |

**Next up — Day 7:** URL parameters (`req.params`) and query strings (`req.query`) — how to build routes like `/users/42` and `/search?q=node`.

---

## 11. Q&A

*(Questions from the lesson will be added here.)*

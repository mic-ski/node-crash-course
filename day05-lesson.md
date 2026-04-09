# Day 5 — Your First HTTP Server

**Day goal:** Build a working HTTP server in Node.js, understand how requests and responses work, use status codes and headers, and write basic routing.

**How it fits the bigger picture:**  
Days 1–4 were foundations — JavaScript, Node modules, files, async. Today you build something you can actually open in a browser. This is the core of all backend development. Day 6 replaces this raw `http` module code with Express, which does the same thing but with much less boilerplate.

---

## 1. How HTTP Works

Every time your browser loads a page, it sends an **HTTP request** and gets back an **HTTP response**.

```
Browser                         Server
  |                               |
  |  GET /users HTTP/1.1          |
  |  Host: localhost:3000         |
  | ─────────────────────────── > |
  |                               |  (your Node code runs here)
  |  HTTP/1.1 200 OK              |
  |  Content-Type: application/json
  |  [{"id":1,"name":"Alice"}]    |
  | < ─────────────────────────── |
```

**Request** — sent by the client (browser, app, `curl`):
- Method — what to do (`GET`, `POST`, `PUT`, `DELETE`)
- URL — which resource (`/users`, `/about`)
- Headers — metadata (`Content-Type`, `Authorization`, etc.)
- Body — data sent with `POST`/`PUT` (covered Day 8)

**Response** — sent by the server (your Node code):
- Status code — result number (`200`, `404`, `500`)
- Headers — metadata about the response
- Body — the actual content (HTML, JSON, text)

---

## 2. Your First Server

**Run:** `node day-05/01-hello-server.js`  
Then open `http://localhost:3000` in your browser.

```js
// 01-hello-server.js
const http = require("http"); // Node built-in

// http.createServer(callback) — callback runs on every request
// Node passes req and res in automatically
const server = http.createServer(function (req, res) {
  res.writeHead(200, { "Content-Type": "text/plain" }); // status + headers
  res.end("Hello from Node.js!\n");                      // body + close
});

server.listen(3000, function () {
  console.log("Server running at http://localhost:3000");
});
```

**Syntax notes:**
- `http.createServer(fn)` — `fn` is a callback, called on every request
- `req` — the incoming request object (read from it)
- `res` — the outgoing response object (write to it)
- `res.writeHead(code, headersObject)` — set status code and headers
- `res.end(body)` — send the body and finish the response. Always call this — if you forget it, the browser will hang waiting.
- `server.listen(port, fn)` — start the server; `fn` runs once when ready

> **Port:** A number that identifies which program on the machine should receive the connection. Port `3000` is common for development. Port `80` is standard HTTP, `443` is HTTPS.

---

## 3. Inspecting the Request

**Run:** `node day-05/02-inspect-request.js`  
Visit different URLs and watch the terminal.

```js
// 02-inspect-request.js
const http = require("http");

const server = http.createServer(function (req, res) {
  console.log("Method:", req.method);   // "GET"
  console.log("URL:", req.url);         // "/about"
  console.log("Headers:", req.headers); // { host: 'localhost:3000', ... }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("You requested: " + req.method + " " + req.url + "\n");
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

`req.url` always starts with `/`. Visiting `http://localhost:3000/about` gives `req.url === "/about"`.

---

## 4. Status Codes

Every HTTP response includes a **status code** — a 3-digit number telling the client what happened.

| Code | Name | When to use |
|---|---|---|
| `200` | OK | Request succeeded |
| `201` | Created | New resource was created (often after POST) |
| `301` | Moved Permanently | Redirect to a new URL |
| `400` | Bad Request | Client sent invalid data |
| `401` | Unauthorized | Not logged in |
| `403` | Forbidden | Logged in but not allowed |
| `404` | Not Found | URL doesn't exist |
| `500` | Internal Server Error | Server crashed |

**Run:** `node day-05/03-status-codes.js`

```js
// 03-status-codes.js
const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("200 OK\n");
  } else if (req.url === "/created") {
    res.writeHead(201, { "Content-Type": "text/plain" });
    res.end("201 Created\n");
  } else if (req.url === "/bad") {
    res.writeHead(400, { "Content-Type": "text/plain" });
    res.end("400 Bad Request\n");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found — " + req.url + " does not exist\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

---

## 5. Headers

**Headers** are key-value pairs sent with every request and response. They describe the data without being the data itself.

The most important response header: **`Content-Type`** — tells the client how to interpret the body.

| Content-Type | What it means |
|---|---|
| `text/plain` | Plain text |
| `text/html` | HTML — browser will render it |
| `application/json` | JSON data — the standard for APIs |

**Run:** `node day-05/04-headers.js`

```js
// 04-headers.js
const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.url === "/html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello</h1><p>This is <strong>HTML</strong></p>");

  } else if (req.url === "/json") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Hello", status: "ok" }));

  } else if (req.url === "/custom") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "X-Powered-By": "Node.js",
      "Cache-Control": "no-cache",
    });
    res.end("Response with custom headers\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Syntax note:** `JSON.stringify(obj)` converts a JavaScript object to a JSON string — the opposite of `JSON.parse()`.

> **Tip:** Open browser DevTools → Network tab → click a request → Headers section to see all headers in both directions.

---

## 6. Routing

**Routing** means: send a different response depending on the URL (and method). It's the core logic of any web server.

**Run:** `node day-05/05-routing.js`

```js
// 05-routing.js
const http = require("http");

const users = [
  { id: 1, name: "Alice", role: "admin" },
  { id: 2, name: "Bob",   role: "user"  },
];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(function (req, res) {
  const method = req.method;
  const url = req.url;

  if (method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Welcome!\n");

  } else if (method === "GET" && url === "/users") {
    sendJSON(res, 200, users);

  } else if (method === "GET" && url === "/about") {
    sendJSON(res, 200, { name: "Day 5 Server", version: "1.0" });

  } else {
    sendJSON(res, 404, { error: "Route not found: " + url });
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

**Pattern:** `if (method === "GET" && url === "/path")` — check both method and URL. This is exactly what Express does under the hood, just with nicer syntax.

---

## 7. Why Express? (Preview)

The raw `http` module works but gets tedious fast:
- You write `if/else` for every route manually
- Parsing URL parameters is painful
- You repeat `writeHead` + `JSON.stringify` everywhere
- Handling `POST` bodies requires extra work

Day 6 introduces **Express** — a thin layer on top of `http` that handles all of this cleanly.

---

## 8. Syntax Notes

| Syntax | What it means |
|---|---|
| `http.createServer(fn)` | Create a server; `fn` runs on every request |
| `req.method` | HTTP method string: `"GET"`, `"POST"`, etc. |
| `req.url` | URL path string: `"/"`, `"/users"`, etc. |
| `req.headers` | Object with all request headers |
| `res.writeHead(code, {})` | Set status code + response headers |
| `res.end(body)` | Send body and finish the response |
| `server.listen(port, fn)` | Start server; `fn` runs once when ready |
| `JSON.stringify(obj)` | Convert JS object → JSON string |
| `JSON.parse(str)` | Convert JSON string → JS object |
| `localhost` | Your own machine — same as `127.0.0.1` |

---

## 9. Exercises

**Exercise 1**  
Create a server on port `3000` with two routes:
- `GET /` — responds with `"Home page"` as plain text, status `200`
- `GET /hello` — responds with `"Hello, world!"` as plain text, status `200`
- Everything else — status `404`, plain text `"Not found"`

**Exercise 2**  
Add a `GET /info` route to your server from Exercise 1 that responds with a JSON object containing: your name (or any name), the current date (`new Date().toString()`), and the Node version (`process.version`).

**Exercise 3**  
Create a server with a `GET /number` route that responds with a random number between 1 and 100 as JSON: `{ "number": 42 }`. Hint: `Math.floor(Math.random() * 100) + 1`.

**Exercise 4**  
Build a small server that serves different `Content-Type` headers:
- `GET /text` → `text/plain`
- `GET /html` → `text/html` with a small HTML page
- `GET /json` → `application/json` with any object

Open each in the browser and observe how the browser renders them differently.

**Exercise 5**  
Add a `console.log` to your server that prints every request in the format:  
`[2026-04-02T10:00:00.000Z] GET /users`  
Hint: `new Date().toISOString()` gives the timestamp.

---

## 10. Solutions

### Exercise 1

```js
// ex1-server.js
const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Home page\n");
  } else if (req.method === "GET" && req.url === "/hello") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello, world!\n");
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 2

```js
// Add inside the server from Exercise 1:
} else if (req.method === "GET" && req.url === "/info") {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({
    name: "Alice",
    date: new Date().toString(),
    nodeVersion: process.version,
  }));
}
```

### Exercise 3

```js
// ex3-random.js
const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.method === "GET" && req.url === "/number") {
    const number = Math.floor(Math.random() * 100) + 1;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ number: number }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 4

```js
// ex4-content-types.js
const http = require("http");

const server = http.createServer(function (req, res) {
  if (req.url === "/text") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("This is plain text.");
  } else if (req.url === "/html") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello</h1><p>This is an <em>HTML</em> page.</p>");
  } else if (req.url === "/json") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ language: "Node.js", day: 5 }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  }
});

server.listen(3000, function () {
  console.log("Server at http://localhost:3000");
});
```

### Exercise 5

```js
// Add at the top of the request handler:
const server = http.createServer(function (req, res) {
  const timestamp = new Date().toISOString();
  console.log("[" + timestamp + "] " + req.method + " " + req.url);

  // ... rest of your routes
});
```

---

## 11. Recap

| Concept | Summary |
|---|---|
| HTTP | Protocol for sending requests and responses over the network |
| Request | What the client sends: method + URL + headers + (body) |
| Response | What the server sends back: status code + headers + body |
| `http.createServer` | Create a Node HTTP server |
| `req.method` | The HTTP method (`GET`, `POST`, etc.) |
| `req.url` | The URL path (`/`, `/users`, etc.) |
| `res.writeHead` | Set status code and headers |
| `res.end` | Send the response body and finish |
| Status codes | 200=OK, 404=Not Found, 500=Server Error |
| `Content-Type` | Header that tells the client what format the body is in |
| `JSON.stringify` | Convert JS object → JSON string for sending |
| Routing | Matching a method + URL to a specific response |

**Next up — Day 6:** Express — a framework that wraps the `http` module with cleaner routing (`app.get()`), automatic JSON handling, and much less repetition.

---

## 12. Q&A

*(Questions from the lesson will be added here.)*

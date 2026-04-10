# Day 08 — Top Lessons from Q&A

## 1. The browser URL bar only sends GET

- Typing a URL in Chrome always sends a GET request — there is no way to send a body from the URL bar
- POST requests need a body, and the URL bar has no place to put one
- To send POST during development, use Thunder Client, curl, or a form/fetch in code

---

## 2. Thunder Client (and curl) are just HTTP clients — not special tools

- Thunder Client is a VS Code GUI for sending any HTTP request
- curl is a terminal command that does the same thing — pre-installed on Windows 10/11 and Mac
- Your Express server doesn't know or care which tool sent the request

```
Chrome URL bar   → GET only
HTML form        → GET or POST
fetch() in JS    → any method
Thunder Client   → any method  ← dev testing tool
curl             → any method  ← dev testing tool
```

---

## 3. Live Server and your Express server are separate things

- Live Server serves static HTML/CSS/JS files from your project folder
- Your Express server runs separately on port 3000
- They are not connected — you cannot test Express routes through Live Server

---

## 4. express.json() and res.json() are opposites

- `express.json()` — parses incoming JSON text into a JS object → stored in `req.body`
- `res.json()` — takes a JS object and converts it to JSON text to send back
- The wire always carries text. Your code always works with objects.

```
Client → sends JSON text → express.json() parses → req.body is JS object
Client ← receives JSON text ← res.json() stringifies ← you pass JS object
```

---

## 5. express.json() runs on every request, but only matters for POST

- `app.use()` means "run this for all requests"
- For GET requests it finds an empty body, does nothing, moves on
- Only has visible effect when a request carries a body with `Content-Type: application/json`

Think of it like a security guard checking everyone for a bag — most people (GET) have none, POST requests are the ones actually carrying something.

---

## 6. req.body being created means valid JSON arrived — not that the content is correct

- `req.body` exists = the JSON was valid and parsed successfully into a JS object
- What's inside it is your responsibility to validate

```js
app.post("/books", function (req, res) {
  // req.body is a JS object here — but you still need to check its contents
  if (!req.body.title) {
    return res.status(400).json({ error: "title is required" });
  }
});
```

---

## 7. JSON is stricter than JavaScript objects or Python dicts

| Format | Keys | String values |
|---|---|---|
| JSON | must have `""` | must have `""` |
| JS object | no quotes needed | need `""` or `''` |
| Python dict | quotes optional | need `""` or `''` |

JSON is a text format for transferring data over the internet — it must be strict so any language can parse it.

---

## 8. GET vs POST — the core difference

- **GET** = client asking for something — data travels in the URL
- **POST** = client sending something — data travels in the body
- Both always get a response back (that's just HTTP — request in, response out)
- With GET the response body is always expected
- With POST the response is a confirmation — required as a status code, but body is optional

---

## 9. The server is open by default — validation is your job

- Any client can POST anything at any time
- The server accepts it into `req.body` — but your route code decides what to do with it
- Never trust what the client sends — always validate

```
client sends anything
    ↓
express.json() parses it (if invalid JSON → 400 error, stops here)
    ↓
req.body is ready
    ↓
your route code runs — this is where you accept or reject it
```

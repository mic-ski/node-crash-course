# Day 3 — Working with Files and Paths

**Day goal:** Use Node's built-in `fs` and `path` modules to read and write files, and build file paths safely.

**How it fits the bigger picture:**  
Day 2 taught you how modules work and how to `require()` them. Today you use that skill to load two of Node's most important built-in modules. File handling is fundamental — servers read config files, write logs, and store data. You'll also get your first taste of async code (callbacks), which Day 4 will expand on.

---

## 1. Built-in Modules

Node.js ships with a set of **built-in modules** — ready-to-use tools you load with `require()`, no install needed.

| Module | What it does |
|---|---|
| `fs` | File system — read, write, delete files |
| `path` | Build and inspect file paths safely |
| `http` | Create HTTP servers (Day 5) |
| `os` | Info about the operating system |

You load them the same way as your own modules — just without `./`:

```js
const fs = require("fs");     // built-in: no "./"
const path = require("path"); // built-in: no "./"
const math = require("./mymath"); // your own file: needs "./"
```

---

## 2. The `path` Module

File paths look different on Windows (`\`) vs Mac/Linux (`/`). The `path` module handles this for you automatically.

**Run:** `node day-03/01-path-basics.js`

```js
// 01-path-basics.js
const path = require("path");

// path.join() — builds a path from parts, using the right separator
const filePath = path.join("data", "notes", "hello.txt");
console.log("Joined path:", filePath);
// Windows → data\notes\hello.txt
// Mac/Linux → data/notes/hello.txt

// path.basename() — just the filename
const full = "/users/michal/projects/notes.txt";
console.log("Basename:", path.basename(full));             // → notes.txt
console.log("No extension:", path.basename(full, ".txt")); // → notes

// path.extname() — file extension
console.log("Extension:", path.extname(full));             // → .txt

// path.dirname() — folder part
console.log("Directory:", path.dirname(full));             // → /users/michal/projects

// __dirname — absolute path of the folder this script is in
console.log("This file lives in:", __dirname);

// Best practice: use path.join + __dirname to get a reliable absolute path
const safePath = path.join(__dirname, "sample.txt");
console.log("Absolute path to sample.txt:", safePath);
```

**Why use `path.join()` instead of string concatenation?**  
`"data" + "/" + "file.txt"` breaks on Windows. `path.join("data", "file.txt")` works everywhere.

---

## 3. Relative vs Absolute Paths

| Type | Example | What it means |
|---|---|---|
| Relative | `"./data/file.txt"` | Relative to where you ran `node` from |
| Absolute | `"C:\projects\data\file.txt"` | Full path, always unambiguous |

**Problem with relative paths in Node:**  
If you run `node scripts/read.js` from a parent folder, `"./data/file.txt"` resolves relative to that parent — not to where the script is. This can cause "file not found" errors.

**Solution:** Always use `path.join(__dirname, "filename")` for files next to your script.

```js
// Safe: always finds sample.txt next to THIS file, no matter where you run node from
const filePath = path.join(__dirname, "sample.txt");
```

---

## 4. Reading Files (Synchronous)

Synchronous means: **pause everything, wait for the file, then continue**.

**Run:** `node day-03/02-read-sync.js`

```js
// 02-read-sync.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");

// readFileSync returns the file content as a string
// "utf8" = decode bytes as text (without it you get a Buffer — raw binary)
const content = fs.readFileSync(filePath, "utf8");

console.log("File content:");
console.log(content);
console.log("Type of content:", typeof content); // → string

// Split into lines — same idea as Python's .splitlines()
const lines = content.split("\n");
console.log("First line:", lines[0]);
```

> **Python analogy:**
> ```python
> with open("sample.txt", "r") as f:
>     content = f.read()
> ```

---

## 5. Writing Files (Synchronous)

**Run:** `node day-03/03-write-sync.js`

```js
// 03-write-sync.js
const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "output.txt");

// writeFileSync creates the file if it doesn't exist, overwrites if it does
fs.writeFileSync(outputPath, "Hello from Node.js!\nThis was written by 03-write-sync.js\n");

console.log("File written to:", outputPath);

// Append instead of overwrite — use the flag "a"
fs.writeFileSync(outputPath, "Appended line.\n", { flag: "a" });

console.log("Line appended.");

// Read back to confirm
const result = fs.readFileSync(outputPath, "utf8");
console.log("File now contains:");
console.log(result);
```

**Syntax note:** `{ flag: "a" }` is an **options object** — a plain `{}` object passed as a parameter to configure behavior. You'll see this pattern constantly in Node.

---

## 6. Reading Files (Asynchronous — Callback Style)

Asynchronous means: **start the task, keep going, handle the result later**.

**Run:** `node day-03/04-read-async.js`

```js
// 04-read-async.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");

console.log("1 — Before readFile");

// fs.readFile(path, encoding, callback)
// The callback is a function Node calls when the file is ready
// It receives: err (Error or null), data (file content as string)
fs.readFile(filePath, "utf8", function (err, data) {
  if (err) {
    console.log("Error:", err.message);
    return;
  }
  console.log("3 — File content:");
  console.log(data);
});

console.log("2 — After readFile call (runs BEFORE file is ready!)");

// Output order: 1 → 2 → 3
// Sync would be:  1 → file content → 2
```

**Key concept:** The function passed to `readFile` is called a **callback** — a function you hand to Node and say "call this when you're done." Day 4 covers this in depth with Promises and `async/await`.

---

## 7. Writing Files (Asynchronous — Callback Style)

**Run:** `node day-03/05-write-async.js`

```js
// 05-write-async.js
const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "async-output.txt");

console.log("1 — Starting async write");

// fs.writeFile(path, content, callback)
// callback gets: err (null if success)
fs.writeFile(outputPath, "Written asynchronously!\n", function (err) {
  if (err) {
    console.log("Error:", err.message);
    return;
  }
  console.log("3 — File written to:", outputPath);

  // Common pattern: nest the next step inside the callback
  // so you know the file exists before reading it
  fs.readFile(outputPath, "utf8", function (err, data) {
    if (err) return;
    console.log("4 — Read back:", data);
  });
});

console.log("2 — After writeFile call (file not done yet!)");
```

---

## 8. Sync vs Async — When to Use Which

| | Sync | Async |
|---|---|---|
| Code style | Simpler, top-to-bottom | More complex (callbacks) |
| Blocks execution? | Yes — nothing else runs | No — other code can run |
| Good for | Startup scripts, small tools | Servers, anything that handles requests |

**Rule of thumb:** In a server (Day 5+), always use async — you don't want one user's file read to freeze everyone else's requests.

---

## 9. Syntax Notes

| Syntax | What it means |
|---|---|
| `require("fs")` | Load a built-in module — no path needed |
| `require("./file")` | Load your own file — `./` required |
| `path.join(a, b)` | Combine path parts safely |
| `__dirname` | Absolute path to this file's folder |
| `"utf8"` | Decode file bytes as readable text |
| `function(err, data) {}` | Callback — a function passed as an argument |
| `{ flag: "a" }` | Options object — `{}` with key-value settings |
| `\n` | Newline character inside a string |

---

## 10. Exercises

**Exercise 1**  
Create a file `notes.txt` with at least 3 lines of text. Write a script `read-notes.js` that reads it synchronously and logs each line individually (use `.split("\n")`).

**Exercise 2**  
Write a script `create-log.js` that creates a file `log.txt` and writes the current date/time to it. Hint: `new Date().toString()` gives you the current date as a string.

**Exercise 3**  
Write a script `append-log.js` that appends a new line to `log.txt` each time it runs (use `{ flag: "a" }`). Run it 3 times and then read the file to see all entries.

**Exercise 4**  
Write a script `path-info.js` that takes a file path as a command-line argument (`process.argv[2]`) and logs its basename, extension, and directory using the `path` module.

Run it like: `node path-info.js /some/folder/notes.txt`

**Exercise 5 (async)**  
Rewrite Exercise 1 (`read-notes.js`) using `fs.readFile` instead of `fs.readFileSync`. Add a `console.log("Starting...")` before the call and `console.log("Called readFile...")` after, and observe the output order.

---

## 11. Solutions

### Exercise 1

```js
// read-notes.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");
const content = fs.readFileSync(filePath, "utf8");
const lines = content.split("\n");

lines.forEach(function (line, index) {
  console.log("Line " + (index + 1) + ":", line);
});
```

### Exercise 2

```js
// create-log.js
const fs = require("fs");
const path = require("path");

const logPath = path.join(__dirname, "log.txt");
const entry = new Date().toString() + "\n";

fs.writeFileSync(logPath, entry);
console.log("Log created:", entry.trim());
```

### Exercise 3

```js
// append-log.js
const fs = require("fs");
const path = require("path");

const logPath = path.join(__dirname, "log.txt");
const entry = new Date().toString() + "\n";

fs.writeFileSync(logPath, entry, { flag: "a" });
console.log("Appended:", entry.trim());
```

### Exercise 4

```js
// path-info.js
const path = require("path");

const input = process.argv[2]; // e.g. /some/folder/notes.txt

if (!input) {
  console.log("Usage: node path-info.js <filepath>");
  process.exit(1);
}

console.log("Basename:", path.basename(input));
console.log("Extension:", path.extname(input));
console.log("Directory:", path.dirname(input));
```

### Exercise 5

```js
// read-notes-async.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

console.log("Starting...");

fs.readFile(filePath, "utf8", function (err, data) {
  if (err) {
    console.log("Error:", err.message);
    return;
  }
  const lines = data.split("\n");
  lines.forEach(function (line, index) {
    console.log("Line " + (index + 1) + ":", line);
  });
});

console.log("Called readFile...");

// Output: "Starting..." → "Called readFile..." → lines
```

---

## 12. Recap

| Concept | Summary |
|---|---|
| `require("fs")` | Load the file system module |
| `require("path")` | Load the path helper module |
| `path.join()` | Build a path from parts, cross-platform |
| `__dirname` | Absolute path to this file's folder |
| `fs.readFileSync` | Read a file, wait until done (blocking) |
| `fs.writeFileSync` | Write a file, wait until done (blocking) |
| `fs.readFile` | Read a file asynchronously via callback |
| `fs.writeFile` | Write a file asynchronously via callback |
| `"utf8"` | Tells Node to decode bytes as readable text |
| `{ flag: "a" }` | Append mode — don't overwrite, add to the end |
| Callback | A function you pass in, called when work is done |

**Next up — Day 4:** Async JavaScript in depth — callbacks, Promises, and `async/await`. You'll replace callback-style file reading with the cleaner modern style.

---

## 13. Q&A

*(Questions from the lesson will be added here.)*

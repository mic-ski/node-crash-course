# Day 9 — npm and Packages

**Day goal:** Understand what npm is, what `package.json` does, how to install packages, and how to define npm scripts to run your project.

**How it fits the bigger picture:**  
Every real Node.js project uses npm. Days 6–8 used Express but skipped over how it got there. Today you understand the tooling behind it — the thing that makes sharing and reusing code possible.

---

## 1. What is npm?

npm stands for **Node Package Manager**. It comes bundled with Node.js.

It does two things:
1. **Installs packages** (libraries) from the internet into your project.
2. **Runs scripts** you define (like `start`, `test`, custom shortcuts).

> **Python analogy:** npm is like `pip`. `package.json` is like `requirements.txt` (but more powerful).

---

## 2. `package.json`

`package.json` is a plain JSON file that describes your project. Every Node.js project has one.

You create it by running:
```bash
npm init -y
```
(`-y` skips all the questions and uses sensible defaults.)

Example `package.json`:
```json
{
  "name": "my-project",
  "version": "1.0.0",
  "description": "A small Node app",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "greet": "node -e \"console.log('hello')\""
  },
  "dependencies": {
    "express": "^5.2.1"
  }
}
```

Key fields:

| Field | What it is |
|---|---|
| `name` | Your project name (string) |
| `version` | Current version (string) |
| `main` | Entry point file |
| `scripts` | Shortcut commands (object) |
| `dependencies` | Packages your project needs (object) |

---

## 3. Installing a Package

```bash
npm install express
```

This does three things:
1. Downloads Express into `node_modules/`
2. Adds `"express": "^5.2.1"` to your `dependencies` in `package.json`
3. Creates / updates `package-lock.json` (exact version lock — don't edit manually)

**Read it in code:**

**Run:** `node day-09/01-package-json.js`

```js
// 01-package-json.js
const fs = require("fs");

// Read your package.json as raw text, then parse it into a JS object
const raw = fs.readFileSync(__dirname + "/package.json", "utf8");
const pkg = JSON.parse(raw); // turns the string into an object

console.log("Name:", pkg.name);              // string
console.log("Version:", pkg.version);         // string
console.log("Dependencies:", pkg.dependencies); // object
```

Or more simply, Node lets you `require()` JSON directly:
```js
const pkg = require("./package.json"); // auto-parsed for you
console.log(pkg.name); // "day-09"
```

---

## 4. `node_modules/`

When you run `npm install`, all packages go into a folder called `node_modules/`.

**Run:** `node day-09/03-node-modules.js`

```js
// 03-node-modules.js
const fs = require("fs");
const path = require("path");

const packages = fs.readdirSync(
  path.join(__dirname, "node_modules")
).filter(n => !n.startsWith("."));

console.log("Total packages:", packages.length);
// Even with only 1 install (express), you may see 60+ packages —
// because express itself depends on other packages.
```

**Important rules about `node_modules/`:**
- Never edit files inside it.
- Never commit it to git — add `node_modules/` to your `.gitignore`.
- To recreate it on a new machine: just run `npm install` and npm reads `package.json` to restore everything.

---

## 5. Dependencies and the `^` Version Symbol

When you see `"express": "^5.2.1"` in `package.json`:

| Symbol | Meaning |
|---|---|
| `^5.2.1` | Install 5.x.x — allow minor/patch updates, not major |
| `~5.2.1` | Install 5.2.x — allow only patch updates |
| `5.2.1` | Install exactly this version, nothing else |

> **Why does this matter?** Major version changes (5 → 6) can break your code. The `^` is a safe default that gets bug fixes without breaking changes.

---

## 6. npm Scripts

Scripts in `package.json` are command shortcuts. You run them with `npm run <name>`.

Two special ones don't need `run`:
- `npm start` (not `npm run start`)
- `npm test` (not `npm run test`)

**Run:** `npm start` from inside `day-09/`

```json
"scripts": {
  "start": "node 04-scripts.js",
  "read-pkg": "node 01-package-json.js"
}
```

```bash
npm start          # runs: node 04-scripts.js
npm run read-pkg   # runs: node 01-package-json.js
```

**Run:** `node day-09/04-scripts.js`

```js
// 04-scripts.js
const express = require("express");
const app = express();

app.get("/", function (req, res) {
  res.json({ message: "Started via npm start!" });
});

app.listen(3000, function () {
  console.log("Server on http://localhost:3000");
});
```

---

## 7. `package-lock.json`

When you run `npm install`, two files are created or updated:
- `package.json` — your requirements (you control this)
- `package-lock.json` — the exact resolved versions (npm controls this)

You **commit** `package-lock.json` to git (unlike `node_modules/`). It ensures everyone on the team installs the exact same versions.

---

## 8. Syntax Notes

```js
// require() a JSON file — Node parses it automatically into a JS object
const pkg = require("./package.json");
pkg.name        // string
pkg.version     // string
pkg.dependencies  // object  { "express": "^5.2.1" }
pkg.scripts     // object  { "start": "node index.js" }
```

```bash
npm init -y                # create package.json
npm install <package>      # install a package, saves to dependencies
npm install                # install everything listed in package.json
npm run <script>           # run a script from package.json
npm start                  # shorthand for npm run start
```

---

## 9. Exercises

Try these before looking at the solutions.

**Exercise 1**  
Log the `name`, `version`, and `description` from `package.json` using `require()`.

**Exercise 2**  
Count how many folders are in `node_modules/` and log the total.  
Hint: `fs.readdirSync()` returns an array — use `.length`.

**Exercise 3**  
Add a new npm script called `"greet"` to `package.json`.  
It should run: `node -e "console.log('Hello from npm!')"`  
Then test it with: `npm run greet`  
(This one is done in `package.json`, not a `.js` file.)

**Exercise 4**  
Create a tiny Express server with one route: `GET /info`  
It should return JSON like:
```json
{ "name": "day-09", "version": "1.0.0" }
```
Read those values from `package.json` — don't hardcode them.

---

## 10. Solutions

See `day-09/06-solutions.js` for working code.

**Exercise 1:**
```js
const pkg = require("./package.json");
console.log(pkg.name, pkg.version, pkg.description);
```

**Exercise 2:**
```js
const fs = require("fs");
const path = require("path");
const pkgs = fs.readdirSync(path.join(__dirname, "node_modules"))
               .filter(n => !n.startsWith("."));
console.log("Total:", pkgs.length);
```

**Exercise 3 — in package.json:**
```json
"scripts": {
  "greet": "node -e \"console.log('Hello from npm!')\""
}
```
Then: `npm run greet`

**Exercise 4:**
```js
const express = require("express");
const pkg = require("./package.json");
const app = express();

app.get("/info", function (req, res) {
  res.json({ name: pkg.name, version: pkg.version });
});

app.listen(3000);
```

---

## 11. Recap

| Concept | Key point |
|---|---|
| `npm` | Package manager that comes with Node |
| `npm init -y` | Creates `package.json` |
| `npm install <pkg>` | Downloads a package + adds it to `dependencies` |
| `node_modules/` | Where packages live — never commit this |
| `package-lock.json` | Exact version lock — do commit this |
| `require("./package.json")` | Loads JSON as a plain JS object |
| npm scripts | Shortcuts for commands, run with `npm run <name>` |

Next up — **Day 10: Errors and Debugging** — where you learn to read error messages, understand stack traces, and debug Node apps.

---

## 12. Q&A

*Questions from this lesson will appear here.*

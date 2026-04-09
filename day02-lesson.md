# Day 2 — Node.js Fundamentals

**Day goal:** Understand what Node.js is, how it differs from the browser, and how to split code across files using `require()` and `module.exports`.

**How it fits the bigger picture:**  
Day 1 was pure JavaScript syntax. Today we step into Node.js itself — the runtime that lets JavaScript run outside a browser. Everything from Day 3 onward (files, servers, Express) depends on understanding this layer.

---

## 1. What is Node.js?

Node.js is a **runtime** — a program that runs JavaScript on your computer (or a server), outside of any browser.

| | Browser JS | Node.js |
|---|---|---|
| Runs in | Chrome, Firefox, etc. | Your terminal |
| Can access | The webpage (DOM) | Your file system, network |
| Main use | Making websites interactive | Backend servers, scripts, tools |

Node uses the same JavaScript language, but adds its own tools on top (file system access, HTTP servers, etc.).

> **Python analogy:** Python the language runs inside CPython (the runtime). JavaScript the language runs inside Node.js (or a browser). Same idea.

---

## 2. The Node Runtime and Globals

When Node runs a `.js` file, it gives you a few **global variables** for free — no import needed.

| Global | What it is |
|---|---|
| `__filename` | Full path to the current file (string) |
| `__dirname` | Full path to the current folder (string) |
| `process` | Object with info about the running program |
| `console` | Logging (same as browser) |

**Run:** `node 01-globals.js`

```js
// 01-globals.js
console.log("This file is:", __filename);
console.log("This folder is:", __dirname);
```

---

## 3. The `process` Object

`process` is a global object that describes the running Node program.

**Run:** `node 02-process.js` — then try `node 02-process.js hello world`

```js
// 02-process.js
console.log("Platform:", process.platform);   // 'win32', 'linux', 'darwin'
console.log("Node version:", process.version); // e.g. 'v20.11.0'

// process.argv is an array of command-line arguments
console.log("All arguments:", process.argv);

// Slice off the first 2 (node path + script path) to get YOUR args
const myArgs = process.argv.slice(2);
console.log("Your arguments:", myArgs);
```

**Syntax note:** `.slice(2)` on an array means "give me everything from index 2 onward." Same as Python's `my_list[2:]`.

---

## 4. Modules and `require()`

In Node, every `.js` file is a **module** — a self-contained chunk of code.

To share code between files you use two things:
- `module.exports` — in the file that **gives** something
- `require()` — in the file that **receives** something

### Exporting one thing

**File:** `03-mymath.js` (the module)

```js
function add(a, b) {
  return a + b;
}

module.exports = add; // hand the function to whoever requires this file
```

**File:** `04-require-demo.js` (the consumer)

**Run:** `node 04-require-demo.js`

```js
const add = require("./03-mymath"); // load the file, get back the function

console.log(typeof add);    // → 'function'
console.log(add(3, 5));     // → 8
```

**Syntax notes:**
- `"./"` means "look in the same folder as this file"
- No need to write `.js` — Node adds it automatically
- `require()` returns whatever the module set as `module.exports`

### Exporting multiple things

**File:** `05-multi-export.js`

```js
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }

// Export an object — { key: value } syntax
module.exports = {
  add: add,
  subtract: subtract,
  multiply: multiply,
};
```

**File:** `06-require-multi.js`

**Run:** `node 06-require-multi.js`

```js
const math = require("./05-multi-export");

console.log(math.add(10, 4));      // → 14
console.log(math.subtract(10, 4)); // → 6
console.log(math.multiply(10, 4)); // → 40

// Destructuring — pull out only what you need
const { add, subtract } = require("./05-multi-export");
console.log(add(1, 2));      // → 3
console.log(subtract(9, 3)); // → 6
```

**Syntax note:** `const { add, subtract } = someObject` is **destructuring**. It's shorthand for:
```js
const add = someObject.add;
const subtract = someObject.subtract;
```
Python equivalent: `add, subtract = math["add"], math["subtract"]`

---

## 5. Python Comparison

**Run:** `python compare-import.py`

| Python | Node.js |
|---|---|
| `import math` | `const math = require('./math')` |
| `from math import sqrt` | `const { sqrt } = require('./math')` |
| Any `.py` file is importable | Must set `module.exports` to share |
| No explicit export needed | `module.exports` required |

---

## 6. Brief: ES Modules (`import`/`export`)

You may see this syntax online — it's the modern alternative to `require`:

```js
// ES Module syntax (NOT what we use today — covered on Day 11)
import { add } from './mymath.js';
export function add(a, b) { return a + b; }
```

For now: **use `require` / `module.exports`**. It's the default in Node.js and what most tutorials use. We'll cover the difference on Day 11.

---

## 7. Exercises

Try these yourself before looking at the solutions.

**Exercise 1**  
Create a file `greet.js` that exports a single function `greet(name)` which returns the string `"Hello, <name>!"`. Create `run-greet.js` that requires it and logs `greet("Alice")`.

**Exercise 2**  
Create a file `converter.js` that exports two functions: `kmToMiles(km)` and `milesToKm(miles)`. Use the conversion rate `1 km = 0.621371 miles`. Create `run-converter.js` that requires both and logs a few conversions.

**Exercise 3**  
In any `.js` file, use `process.argv` to read a name from the command line and log `"Hello, <name>!"`. Run it with `node yourfile.js Alice`.

**Exercise 4**  
Create a file that logs `__dirname` and `__filename`, then uses `process.platform` to print a different message depending on the OS:
- Windows (`win32`): `"Running on Windows"`
- Other: `"Running on Unix-like OS"`

---

## 8. Solutions

### Exercise 1

```js
// greet.js
function greet(name) {
  return "Hello, " + name + "!";
}
module.exports = greet;
```

```js
// run-greet.js
const greet = require("./greet");
console.log(greet("Alice")); // → Hello, Alice!
```

### Exercise 2

```js
// converter.js
function kmToMiles(km) {
  return km * 0.621371;
}
function milesToKm(miles) {
  return miles / 0.621371;
}
module.exports = { kmToMiles, milesToKm };
```

```js
// run-converter.js
const { kmToMiles, milesToKm } = require("./converter");
console.log(kmToMiles(10));  // → 6.21371
console.log(milesToKm(6));   // → 9.656...
```

### Exercise 3

```js
// hello-arg.js — run with: node hello-arg.js Alice
const name = process.argv[2]; // argv[2] is the first custom argument
console.log("Hello, " + name + "!");
```

### Exercise 4

```js
// platform-check.js
console.log(__dirname);
console.log(__filename);

if (process.platform === "win32") {
  console.log("Running on Windows");
} else {
  console.log("Running on Unix-like OS");
}
```

---

## 9. Recap

| Concept | Summary |
|---|---|
| Node.js | JavaScript runtime outside the browser |
| `__filename` / `__dirname` | Auto-available globals for file/folder path |
| `process` | Global object: OS info, CLI args, exit control |
| `process.argv` | Array of command-line arguments |
| `module.exports` | What a file shares with the outside world |
| `require()` | Load another file's exports |
| Destructuring | `const { a, b } = obj` — pull out specific keys |

**Next up — Day 3:** Working with files and paths using Node's built-in `fs` and `path` modules. You'll use `require()` to load them.

---

## 10. Q&A

*(Questions from the lesson will be added here.)*

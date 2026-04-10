# Day 11 — CommonJS vs ES Modules

**Day goal:** Understand the two module systems in Node.js — CommonJS (`require`) and ES Modules (`import`) — what they look like, how they differ, and which to use when.

**How it fits the bigger picture:**  
Every file you've written so far uses CommonJS (`require` / `module.exports`). But modern JavaScript — in browsers, frameworks, and newer Node projects — uses ES Modules (`import` / `export`). You will see both in the wild, so today you learn to read and write each style and understand the key differences.

---

## 1. Two Module Systems

Node.js supports two ways to split code across files:

| | CommonJS (CJS) | ES Modules (ESM) |
|---|---|---|
| Keywords | `require()` / `module.exports` | `import` / `export` |
| Default in Node? | Yes | No — needs `"type": "module"` |
| Used in this course? | Days 2–10 | Today onwards |
| Available since | Node.js 0.x | Node.js 12+ |

> **Python analogy:**  
> Both are like Python's `import` — just two different syntaxes for the same idea.  
> CJS = older style, ESM = newer style.

---

## 2. CommonJS — `require` / `module.exports`

This is what you've been using all course. No extra setup needed.

**Exporting** — `cjs/math.js`:

```js
// cjs/math.js
function add(a, b) { return a + b; }
const PI = 3.14159;

// Put everything you want to share on module.exports
module.exports = { add, PI };
```

**Importing** — `cjs/main.js`:

```js
// cjs/main.js
// Run: node day-11/cjs/main.js

const math = require("./math");       // returns the whole exported object
console.log(math.add(2, 3));          // 5
console.log(math.PI);                 // 3.14159

// Or destructure straight away:
const { add, PI } = require("./math");
console.log(add(1, 1));               // 2
```

**Run:** `node day-11/cjs/main.js`

Key CJS rules:
- `require()` can go **anywhere** in the file — even inside a function or `if` block.
- File extension is **optional** — `require("./math")` and `require("./math.js")` both work.
- `module.exports` can be an object, a function, a class — anything.

---

## 3. ES Modules — `import` / `export`

The modern standard. To use ESM in Node you need one of:
- `"type": "module"` in your `package.json`, **or**
- name your file `.mjs` instead of `.js`

The `esm/` folder already has `esm/package.json` with `"type": "module"` set.

**Exporting** — `esm/math.js`:

```js
// esm/math.js
// Each export is marked inline with the export keyword
export function add(a, b) { return a + b; }
export const PI = 3.14159;
```

**Importing** — `esm/main.js`:

```js
// esm/main.js
// Run: node day-11/esm/main.js

import { add, PI } from "./math.js";  // .js extension is REQUIRED in ESM

console.log(add(2, 3));  // 5
console.log(PI);         // 3.14159

// Import everything under one name with * as
import * as math from "./math.js";
console.log(math.add(5, 5)); // 10
```

**Run:** `node day-11/esm/main.js`

Key ESM rules:
- `import` must go at the **top of the file** — not inside functions or `if` blocks.
- File extension (`.js`) is **required** in the path.
- Needs `"type": "module"` in the nearest `package.json`.

---

## 4. Named vs Default Exports

There are two kinds of exports in ESM (and a CJS equivalent for each).

### Named exports — use `{ }` on import
```js
// exporting
export function add() {}
export const PI = 3.14;

// importing — names must match exactly
import { add, PI } from "./math.js";
```

### Default export — no `{ }` on import
```js
// exporting — one per file
export default function greet(name) {
  return "Hello, " + name;
}

// importing — you can name it anything you like
import greet from "./greet.js";
import hello from "./greet.js";  // also valid — any name works
```

CJS equivalent of a default export:
```js
// exporting a single thing (not wrapped in an object)
module.exports = function greet(name) {
  return "Hello, " + name;
};

// importing
const greet = require("./greet");   // the whole export IS the function
```

**Beginner tip:** Stick with **named exports** — they are easier to track and your editor can autocomplete them.

---

## 5. Side-by-Side Comparison

**Run:** `node day-11/04-side-by-side.js`

```
TASK              COMMONJS                          ES MODULES
──────────────────────────────────────────────────────────────────
Export a fn       module.exports = { add }          export function add() {}
Import a fn       const { add } = require("./m")    import { add } from "./m.js"
Import all        const m = require("./m")           import * as m from "./m.js"
Default export    module.exports = myFn              export default myFn
Default import    const myFn = require("./m")        import myFn from "./m.js"
Enable it         default in Node                   "type":"module" in package.json
Extension needed? No                                 Yes (.js required)
import at top?    No — anywhere                     Yes — top of file only
```

---

## 6. Which Should You Use?

| Situation | Use |
|---|---|
| Learning Node.js basics | **CJS** — simpler, no setup |
| You see `require()` in existing code | **CJS** — stay consistent |
| Modern project, framework (Next.js, Vite…) | **ESM** |
| Browser JavaScript | **ESM** — browsers don't support `require()` |
| You see `import` in existing code | **ESM** — stay consistent |

**Simple rule for now:** All your Node projects in this course use CJS. If you see a project with `"type": "module"` in `package.json`, you are in ESM territory — use `import`/`export`.

---

## 7. Syntax Notes

```js
// CJS — export
module.exports = { thing1, thing2 };   // object with named properties
module.exports = myFunction;           // single default (not in an object)

// CJS — import
const { thing1 } = require("./file"); // destructure named
const fn = require("./file");         // import the whole export

// ESM — export
export function fn() {}               // named export inline
export const X = 42;                  // named export inline
export default function fn() {}       // default export (one per file)

// ESM — import
import { fn, X } from "./file.js";    // named — curly braces, exact names
import fn from "./file.js";           // default — no curly braces, any name
import * as ns from "./file.js";      // all named exports under one object
```

---

## 8. Exercises

**Exercise 1 (CJS)**  
Create `cjs/greet.js` that exports:
- `greet(name)` — returns `"Hello, <name>!"`
- `DEFAULT_NAME` — the string `"World"`

In `cjs/ex1.js`, `require()` it and log:
```
Hello, Alice!
Hello, World!
```

**Exercise 2 (CJS)**  
Create `cjs/calculator.js` that exports `{ add, subtract, multiply }`.  
In `cjs/ex2.js`, import **only** `add` and `multiply` using destructuring, and log `add(3,4)` and `multiply(3,4)`.

**Exercise 3 (ESM)**  
Inside `esm/`, create `greet.js` using named `export` for the same two things as Exercise 1.  
In `esm/ex3.js`, import them and log the same output.

**Exercise 4 (reading — no code)**  
Answer these questions (put your answers in the Q&A section below):
1. What do you add to `package.json` to switch a folder to ESM?
2. In ESM, do you need the `.js` extension in import paths?
3. Can `require()` go inside a `for` loop? Can `import`?
4. What does `module.exports = myFunction` mean — what does the importer receive?

---

## 9. Solutions

Files are ready to run:
- `node day-11/cjs/ex1.js`
- `node day-11/cjs/ex2.js`
- `node day-11/esm/ex3.js`

**Exercise 1 — cjs/greet.js:**
```js
function greet(name) { return "Hello, " + name + "!"; }
const DEFAULT_NAME = "World";
module.exports = { greet, DEFAULT_NAME };
```
**cjs/ex1.js:**
```js
const { greet, DEFAULT_NAME } = require("./greet");
console.log(greet("Alice"));       // Hello, Alice!
console.log(greet(DEFAULT_NAME));  // Hello, World!
```

**Exercise 2 — cjs/calculator.js:**
```js
function add(a, b)      { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
module.exports = { add, subtract, multiply };
```
**cjs/ex2.js:**
```js
const { add, multiply } = require("./calculator");
console.log(add(3, 4));      // 7
console.log(multiply(3, 4)); // 12
```

**Exercise 3 — esm/greet.js:**
```js
export function greet(name) { return "Hello, " + name + "!"; }
export const DEFAULT_NAME = "World";
```
**esm/ex3.js:**
```js
import { greet, DEFAULT_NAME } from "./greet.js";
console.log(greet("Alice"));       // Hello, Alice!
console.log(greet(DEFAULT_NAME));  // Hello, World!
```

**Exercise 4 answers:**
1. Add `"type": "module"` to `package.json`.
2. Yes — `.js` is required in ESM import paths.
3. `require()` can go anywhere including loops. `import` must be at the top of the file only.
4. The importer receives the function itself directly — not wrapped in an object. `const fn = require("./file")` — `fn` IS the function.

---

## 10. Recap

| Concept | Key point |
|---|---|
| CommonJS | `require()` / `module.exports` — default in Node, no setup |
| ES Modules | `import` / `export` — needs `"type":"module"` in package.json |
| Named export | `export function fn()` → `import { fn }` — names must match |
| Default export | `export default fn` → `import fn` — any name works |
| ESM extension rule | `.js` extension required in import paths |
| ESM top-of-file rule | `import` must be at the top — not inside functions or loops |
| Which to use | CJS for this course; ESM when the project already uses it |

Next up — **Day 12: Mini Project** — you'll combine everything: routes, params, query strings, POST, JSON, and in-memory data into one small working backend.

---

## 12. Q&A

*Questions from this lesson will appear here.*

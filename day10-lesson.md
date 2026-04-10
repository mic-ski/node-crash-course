# Day 10 — Errors and Debugging

**Day goal:** Learn to read error messages, understand stack traces, recognise the most common Node.js errors, and debug using `console.log()`.

**How it fits the bigger picture:**  
Every programmer — beginner and expert — spends a lot of time reading error messages. Being comfortable with errors is one of the most practical skills you can build. Once you can read a stack trace and know the common error types, bugs stop being scary and become puzzles you can solve.

---

## 1. Types of Errors

There are three main kinds of errors in Node.js:

| Type | When it happens | Example |
|---|---|---|
| **SyntaxError** | Before the code runs — Node refuses to start | Missing `)`, typo in `function` |
| **RuntimeError** | While the code is running | Calling `.toUpperCase()` on `undefined` |
| **Logic error** | Code runs fine but gives the wrong result | Loop starts at `1` instead of `0` |

---

## 2. Syntax Errors

A syntax error means you wrote invalid JavaScript. Node reads the file, finds the problem, and refuses to run anything.

```
node day-10/broken.js
```
```
/path/broken.js:3
function greet(name {
                    ^
SyntaxError: Unexpected token '{'
```

**How to fix:**
1. Read the error — it gives you a **line number**.
2. Look at that line (and the line above — errors are sometimes reported one line late).
3. Look for: missing `)` `]` `}`, missing quotes `"` `'`, typo in a keyword like `funtion`.

**Run:** `node day-10/01-syntax-errors.js` — read the comments inside.

---

## 3. Runtime Errors

These happen while the code is running — the program starts, then crashes.

**Run:** `node day-10/02-runtime-errors.js`

```js
// 02-runtime-errors.js

// TypeError — wrong type or wrong method name
const name = "Alice";
name.toUppercase(); // crash! correct is .toUpperCase()
// TypeError: name.toUppercase is not a function

// ReferenceError — variable used before being declared
console.log(age); // crash! "age" doesn't exist yet
// ReferenceError: age is not defined

// TypeError — accessing a property on undefined
const users = [{ name: "Alice" }];
const user = users[5]; // undefined (no crash yet)
console.log(user.name); // crash NOW
// TypeError: Cannot read properties of undefined (reading 'name')
```

The two most common runtime errors:
- **TypeError** — wrong type, wrong method name, or property access on `undefined`
- **ReferenceError** — variable doesn't exist

---

## 4. Stack Traces

When your code crashes, Node prints a **stack trace** — the chain of function calls that led to the error.

**Run:** `node day-10/03-stack-traces.js`

```js
// 03-stack-traces.js

function add(a, b) {
  throw new Error("Something went wrong in add()");
}
function calculate(x, y) { return add(x, y); }
function run() { return calculate(1, 2); }

try {
  run();
} catch (err) {
  console.log(err.stack);
}
```

Output:
```
Error: Something went wrong in add()
    at add (03-stack-traces.js:4)        ← where it crashed
    at calculate (03-stack-traces.js:7)  ← called by calculate
    at run (03-stack-traces.js:8)        ← called by run
    at Object.<anonymous> (03-stack-traces.js:11)
```

**How to read a stack trace:**
1. The **first line** = error type + message. Read this first.
2. Read the call list **top to bottom** = most recent call first.
3. **Ignore** lines with `node:internal` or `node_modules` — those are not your code.
4. Find **your file name** — that's where to look.

---

## 5. `try` / `catch`

`try/catch` lets you handle errors gracefully instead of crashing.

```js
// attempt something that might fail
try {
  const data = JSON.parse("not valid json"); // throws SyntaxError
} catch (err) {
  // err is the Error object
  console.log("Error type:", err.constructor.name); // "SyntaxError"
  console.log("Message:", err.message);              // human-readable description
  console.log("Code:", err.code);                    // e.g. "ENOENT" for file errors
}
```

> **Python analogy:** `try/catch` is exactly like `try/except` in Python.

---

## 6. Common Node.js Errors

**Run:** `node day-10/04-common-errors.js`

### Cannot find module
```
Error: Cannot find module './myFile'
```
Causes: typo in path, forgot `npm install`, wrong `./` vs `../`.

### Cannot read properties of undefined
```
TypeError: Cannot read properties of undefined (reading 'name')
```
Cause: accessing `.name` on something that is `undefined`.  
Fix: check the value exists first.
```js
if (user) {
  console.log(user.name);
}
```

### ENOENT — file not found
```
Error: ENOENT: no such file or directory, open './data.txt'
```
Cause: the file path is wrong or the file doesn't exist.  
Fix: check the path; use `try/catch` and test `err.code === "ENOENT"`.

### EADDRINUSE — port already in use
```
Error: listen EADDRINUSE: address already in use :::3000
```
Cause: you already have a server running on that port.  
Fix: press `Ctrl+C` in the other terminal, or use a different port.

---

## 7. Debugging with `console.log()`

`console.log()` is the simplest and most-used debugging tool.

**Run:** `node day-10/05-debug-with-log.js`

```js
// Always label your logs
console.log("user:", user);          // good
console.log(user);                   // harder to scan

// Log inside loops to see every step
for (let i = 0; i < scores.length; i++) {
  total += scores[i];
  console.log("After index", i, "→ total:", total);
}

// Check the actual type of a value
console.log(typeof "42");  // "string" — not a number!

// Pretty-print nested objects
console.log(JSON.stringify(order, null, 2)); // 2 = indent spaces
```

**`console.error()`** — same as `console.log` but prints to stderr. Use it for error messages so they stand out.

---

## 8. Syntax Notes

```js
// throw — create an error manually
throw new Error("message");    // creates an Error object and crashes unless caught

// try/catch — handle errors without crashing
try {
  // code that might fail
} catch (err) {
  // err.message  — human-readable description   (string)
  // err.stack    — full stack trace             (string)
  // err.code     — short code for system errors (e.g. "ENOENT")
}

// typeof — check the type of any value
typeof "hello"    // "string"
typeof 42         // "number"
typeof true       // "boolean"
typeof undefined  // "undefined"
typeof {}         // "object"
typeof []         // "object"  (arrays are objects in JS)
typeof null       // "object"  (a known quirk of JavaScript)
```

---

## 9. Exercises

**Exercise 1**  
The code below has a syntax error. Run it, read the error, and fix it.
```js
function greet(name) {
  console.log("Hello, " + name)
}
greet("Alice"
greet("Bob");
```

**Exercise 2**  
The code below crashes at runtime. Wrap it in `try/catch`, catch the error, and log `err.message` instead of crashing.
```js
const items = ["apple", "banana"];
console.log(items[0].toUpperCase()); // works fine
console.log(items[5].toUpperCase()); // crashes — why?
```

**Exercise 3**  
This function should sum an array but returns the wrong answer. Add `console.log()` statements inside the loop to find the bug.
```js
function sumArray(nums) {
  let total = 0;
  for (let i = 1; i <= nums.length; i++) {
    total += nums[i];
  }
  return total;
}
console.log(sumArray([1, 2, 3, 4, 5])); // expected: 15
```

**Exercise 4**  
Try to read a file that does not exist using `fs.readFileSync()`.  
Catch the error and check if `err.code === "ENOENT"`.  
Log `"File not found!"` instead of crashing.

---

## 10. Solutions

See `day-10/07-solutions.js` for working code.

**Exercise 1 — bug was missing `)` on `greet("Alice"`:**
```js
greet("Alice"); // add the closing )
```

**Exercise 2 — `items[5]` is `undefined`, `.toUpperCase()` crashes on it:**
```js
try {
  console.log(items[0].toUpperCase());
  console.log(items[5].toUpperCase()); // TypeError caught here
} catch (err) {
  console.log("Caught:", err.message);
}
```

**Exercise 3 — two bugs: starts at `i = 1` (skips index 0), and `i <= length` reads past the end:**
```js
for (let i = 0; i < nums.length; i++) { // 0 and < fixed
  console.log("i:", i, "nums[i]:", nums[i]);
  total += nums[i];
}
```

**Exercise 4:**
```js
try {
  fs.readFileSync("./ghost-file.txt", "utf8");
} catch (err) {
  if (err.code === "ENOENT") {
    console.log("File not found!");
  }
}
```

---

## 11. Recap

| Concept | Key point |
|---|---|
| SyntaxError | Invalid JS — caught before the code runs |
| TypeError | Wrong type or method, or property of `undefined` |
| ReferenceError | Variable used before it was declared |
| Stack trace | Read top-down; look for your own file name |
| `try/catch` | Handle errors without crashing |
| `err.message` | Human-readable error description |
| `err.code` | Short code for system errors (`ENOENT`, `EADDRINUSE`) |
| `console.log()` | Your main debugging tool — label everything |
| `typeof` | Check the actual type of a value at runtime |

Next up — **Day 11: CommonJS vs ES Modules** — `require` vs `import`, and when to use each.

---

## 12. Q&A

*Questions from this lesson will appear here.*

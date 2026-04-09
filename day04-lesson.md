# Day 4 — Async JavaScript for Node

**Day goal:** Understand what asynchronous code means, why Node uses it, and how to work with it using callbacks, Promises, and `async/await`.

**How it fits the bigger picture:**  
Day 3 introduced async briefly (callback-style `fs.readFile`). Today you fully understand *why* async exists and learn the modern tools to handle it cleanly. Everything from Day 5 onward — servers, APIs, databases — is async. This is the most important conceptual day in the course.

---

## 1. Sync vs Async — The Core Idea

**Synchronous (sync):** Each line waits for the previous one to finish. Simple, top-to-bottom.

**Asynchronous (async):** Start a slow task, keep going, handle the result later. Nothing is blocked.

**Run:** `node day-04/01-sync-vs-async.js`

```js
// 01-sync-vs-async.js

// SYNC — each line waits
console.log("Sync A");
console.log("Sync B");
console.log("Sync C");
// Output: A → B → C

// ASYNC — setTimeout simulates a slow task (e.g. reading a file, calling an API)
console.log("Async A");

setTimeout(function () {
  console.log("Async B — delayed 1 second");
}, 1000);

console.log("Async C");
// Output: A → C → B
```

**Why does Node work this way?**  
A web server handles many users at once. If reading a file for User A froze the whole server, User B would have to wait. Async lets Node start User A's file read and immediately start handling User B while the file loads.

> **Python analogy:** Python is mostly sync by default. Node's core design is async-first.

---

## 2. Callbacks

A **callback** is a function you pass to another function, saying: *"call this when you're done."*

**Run:** `node day-04/02-callbacks.js`

```js
// 02-callbacks.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.txt");

fs.writeFile(filePath, "Hello!\nLine 2\nLine 3\n", function (err) {
  // This function is the callback — called when writeFile finishes
  if (err) {
    console.log("Write error:", err.message);
    return;
  }
  console.log("File written. Now reading...");

  fs.readFile(filePath, "utf8", function (err, data) {
    if (err) {
      console.log("Read error:", err.message);
      return;
    }
    console.log("Content:", data);
  });
});

console.log("writeFile called — callbacks run later");
```

**The problem — Callback Hell:**  
When you have several async steps that depend on each other, callbacks nest deeply:

```js
doA(function () {
  doB(function () {
    doC(function () {
      doD(function () {
        // hard to read, hard to handle errors
      });
    });
  });
});
```

This is why **Promises** were invented.

---

## 3. Promises

A **Promise** is an object representing a future value. It has three states:

| State | Meaning |
|---|---|
| Pending | Work is still in progress |
| Fulfilled | Work succeeded — has a result value |
| Rejected | Work failed — has an error |

**Run:** `node day-04/03-promises.js`

```js
// 03-promises.js

// Create a Promise with new Promise((resolve, reject) => { ... })
// resolve(value) — call to signal success
// reject(error)  — call to signal failure

function wait(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve("Done waiting " + ms + "ms");
    }, ms);
  });
}

// .then() — runs when fulfilled, receives the resolved value
// .catch() — runs when rejected, receives the Error
wait(1000).then(function (result) {
  console.log("Result:", result);
});

// A Promise that rejects
function riskyTask(succeed) {
  return new Promise(function (resolve, reject) {
    if (succeed) resolve("Task succeeded!");
    else reject(new Error("Task failed!"));
  });
}

riskyTask(false)
  .then(function (result) {
    console.log("Success:", result);
  })
  .catch(function (err) {
    console.log("Caught:", err.message);
  });
```

**Syntax notes:**
- `new Promise(function(resolve, reject) { })` — the function you pass is called the **executor**; it runs immediately
- `.then(fn)` and `.catch(fn)` are methods on the Promise object
- `.catch()` is essential — without it, a rejected Promise crashes Node with an unhandled rejection error

---

## 4. `async` / `await`

`async/await` is syntax built on top of Promises. It makes async code look and read like sync code.

| Keyword | What it does |
|---|---|
| `async function` | Declares a function that always returns a Promise |
| `await` | Pauses *this function* until the Promise settles, then gives you the value |

**`await` can only be used inside an `async` function.**

**Run:** `node day-04/04-async-await.js`

```js
// 04-async-await.js

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(function () { resolve(); }, ms);
  });
}

async function runSteps() {
  console.log("Step 1");
  await wait(500);        // pause 500ms — only this function pauses
  console.log("Step 2");  // runs after 500ms
  await wait(500);
  console.log("Step 3");  // runs after another 500ms
}

runSteps();
console.log("This runs right away — before steps complete");

// Error handling — use try/catch, same as Python
async function trySomething() {
  try {
    const result = await riskyTask(false);
    console.log("Result:", result);
  } catch (err) {
    console.log("Caught:", err.message);
  }
}
```

**Key insight:** `await` doesn't freeze Node — it only pauses the current `async` function. The rest of Node keeps running.

---

## 5. Async File I/O with `fs.promises`

`fs.promises` is the Promise-based version of the `fs` module — same functions, but they return Promises instead of using callbacks.

**Run:** `node day-04/05-fs-promises.js`

```js
// 05-fs-promises.js
const fs = require("fs");
const path = require("path");

const fsp = fs.promises; // Promise-flavoured fs
const filePath = path.join(__dirname, "async-data.txt");

async function main() {
  // Write — await means: wait until this finishes before continuing
  await fsp.writeFile(filePath, "Line 1\nLine 2\nLine 3\n");
  console.log("File written.");

  // Read — content is the string value when the Promise fulfills
  const content = await fsp.readFile(filePath, "utf8");
  console.log("Content:", content);

  // Append
  await fsp.writeFile(filePath, "Line 4\n", { flag: "a" });

  const updated = await fsp.readFile(filePath, "utf8");
  console.log("Updated:", updated);
}

// async functions return a Promise — attach .catch() for safety
main().catch(function (err) {
  console.log("Error:", err.message);
});
```

Compare to Day 3's callback style — no nesting, reads top-to-bottom, errors handled in one place.

---

## 6. The Full Picture — Three Styles Compared

All three do the same thing: read a file.

```js
// Style 1: Callback (old, standard Node)
fs.readFile("file.txt", "utf8", function (err, data) {
  console.log(data);
});

// Style 2: Promise + .then()
fs.promises.readFile("file.txt", "utf8").then(function (data) {
  console.log(data);
});

// Style 3: async/await (modern, recommended)
async function run() {
  const data = await fs.promises.readFile("file.txt", "utf8");
  console.log(data);
}
```

**Use `async/await` going forward.** You'll still see callbacks in older code and Node docs — now you can read them too.

---

## 7. Syntax Notes

| Syntax | What it means |
|---|---|
| `setTimeout(fn, ms)` | Call `fn` after `ms` milliseconds — async, non-blocking |
| `new Promise((resolve, reject) => {})` | Create a Promise manually |
| `resolve(value)` | Signal success and pass a value |
| `reject(new Error("msg"))` | Signal failure and pass an error |
| `.then(fn)` | Run `fn` when the Promise fulfills |
| `.catch(fn)` | Run `fn` when the Promise rejects |
| `async function name() {}` | Function that always returns a Promise |
| `await somePromise` | Wait for the Promise, get its value |
| `try { } catch (err) { }` | Handle errors from `await` — same as Python |
| `fs.promises` | Promise-based version of the `fs` module |

---

## 8. Exercises

**Exercise 1**  
Write an async function `delay(ms)` that returns a Promise resolving after `ms` milliseconds. Then write an async function `countdown()` that logs `"3"`, waits 1 second, logs `"2"`, waits 1 second, logs `"1"`, waits 1 second, then logs `"Go!"`.

**Exercise 2**  
Create a Promise-based function `divide(a, b)` that resolves with `a / b` if `b` is not zero, and rejects with an error `"Cannot divide by zero"` if `b` is zero. Test it with `.then()` and `.catch()`.

**Exercise 3**  
Write an async function `readAndCount(filename)` that reads a text file using `fs.promises.readFile` and logs the number of lines. Use `try/catch` to handle errors (e.g. file not found).

**Exercise 4**  
Write an async function `copyFile(src, dest)` that reads a file and writes its content to a new file — effectively copying it. Use `fs.promises` and `async/await`.

**Exercise 5**  
Take the `countdown()` function from Exercise 1 and rewrite it using `.then()` chaining instead of `async/await`. Compare the two — which is easier to read?

---

## 9. Solutions

### Exercise 1

```js
// countdown.js
function delay(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

async function countdown() {
  console.log("3");
  await delay(1000);
  console.log("2");
  await delay(1000);
  console.log("1");
  await delay(1000);
  console.log("Go!");
}

countdown();
```

### Exercise 2

```js
// divide.js
function divide(a, b) {
  return new Promise(function (resolve, reject) {
    if (b === 0) {
      reject(new Error("Cannot divide by zero"));
    } else {
      resolve(a / b);
    }
  });
}

divide(10, 2)
  .then(function (result) { console.log("Result:", result); })
  .catch(function (err) { console.log("Error:", err.message); });

divide(5, 0)
  .then(function (result) { console.log("Result:", result); })
  .catch(function (err) { console.log("Error:", err.message); });
```

### Exercise 3

```js
// read-and-count.js
const fs = require("fs");
const path = require("path");

async function readAndCount(filename) {
  const filePath = path.join(__dirname, filename);
  try {
    const content = await fs.promises.readFile(filePath, "utf8");
    const lines = content.split("\n").filter(function (line) {
      return line.length > 0; // ignore empty lines at end of file
    });
    console.log("Lines in", filename + ":", lines.length);
  } catch (err) {
    console.log("Could not read file:", err.message);
  }
}

readAndCount("data.txt");
readAndCount("missing.txt"); // will hit catch
```

### Exercise 4

```js
// copy-file.js
const fs = require("fs");
const path = require("path");

async function copyFile(src, dest) {
  const srcPath = path.join(__dirname, src);
  const destPath = path.join(__dirname, dest);

  const content = await fs.promises.readFile(srcPath, "utf8");
  await fs.promises.writeFile(destPath, content);

  console.log("Copied", src, "→", dest);
}

copyFile("data.txt", "data-copy.txt").catch(function (err) {
  console.log("Error:", err.message);
});
```

### Exercise 5

```js
// countdown-then.js
function delay(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms);
  });
}

// .then() chain version
function countdown() {
  console.log("3");
  return delay(1000)
    .then(function () { console.log("2"); return delay(1000); })
    .then(function () { console.log("1"); return delay(1000); })
    .then(function () { console.log("Go!"); });
}

countdown();
// async/await version is clearer — this is why await was invented
```

---

## 10. Recap

| Concept | Summary |
|---|---|
| Sync | Each line waits; blocks everything |
| Async | Start task, keep going, handle result later |
| Callback | A function passed in, called when work finishes |
| Callback hell | Deep nesting from chained callbacks — hard to read |
| Promise | Object representing a future value: pending → fulfilled/rejected |
| `.then()` | Handle a fulfilled Promise |
| `.catch()` | Handle a rejected Promise — always include it |
| `async function` | Returns a Promise; allows use of `await` inside |
| `await` | Pause this function until a Promise settles |
| `try/catch` | Handle errors from `await` |
| `fs.promises` | Promise-based file system — use with `async/await` |

**Next up — Day 5:** Your first HTTP server. You'll use `async` understanding to handle requests and send responses — the foundation of every web API.

---

## 11. Q&A

*(Questions from the lesson will be added here.)*

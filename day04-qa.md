# Day 04 — Top Lessons from Q&A

## 1. Why `new Promise()` and not `Promise()`
- `Promise` is a constructor — a function designed to build a new object
- `new` tells JS: "create a fresh object and return it"
- Without `new`, calling `Promise(...)` throws a TypeError
- `Date()` is a rare exception — it works without `new` but returns a plain string instead of a Date object
```js
new Promise(...)   // ✅ correct — builds a Promise object
Promise(...)       // ❌ throws TypeError
Date()             // ✅ works, but returns a string (special case)
new Date()         // ✅ returns a Date object with methods
```

## 2. `resolve` and `reject` are just parameter names
- JS gives you two functions automatically when you create a Promise
- Their names are by convention — you could call them anything
- Position matters: first = success function, second = error function
```js
new Promise(function(resolve, reject) { ... })  // conventional
new Promise(function(done, fail) { ... })       // works exactly the same
```

## 3. Why wrap `resolve` in a function inside `setTimeout`
- `setTimeout(resolve("Done!"), ms)` calls `resolve` immediately — wrong
- `setTimeout(function() { resolve("Done!") }, ms)` passes a function to call later — correct
- setTimeout stores the function and calls it after `ms` milliseconds
```js
// Wrong — resolve() fires immediately
setTimeout(resolve("Done!"), ms)

// Correct — resolve() fires after ms milliseconds
setTimeout(function() { resolve("Done!") }, ms)
```

## 4. `new Promise` wraps `setTimeout`, not `wait()` itself
- The real layers are:
```
wait(ms)
  └── new Promise(...)       ← wraps setTimeout into Promise-land
        └── setTimeout(...)  ← the actual async work
```
- `new Promise` exists to convert `setTimeout`'s old callback style into a Promise
- `wait()` just returns whatever `new Promise` gives it

## 5. A Promise without `.then()` / `.catch()` / `await` is pointless
- The async work still runs, but the result goes nowhere
- Always handle a Promise — otherwise errors silently crash Node
```js
wait(1000)                          // runs but result is lost — avoid
wait(1000).then(...).catch(...)     // correct
const result = await wait(1000)     // correct
```

## 6. `async` functions automatically return a Promise
- You don't need `new Promise(...)` — the `async` keyword wraps the return value
- But `async` alone can't replace `setTimeout` — it only wraps the result
- Use `new Promise` when bridging old callback-style code into Promise-land
```js
async function trySomething() { ... }  // returns a Promise automatically
trySomething().then(...)               // works
```

## 7. Promise nesting — `await` unwraps inner Promises
- An `async` function can contain Promises inside it
- `await` unwraps the inner Promise and gives you the plain value
```js
async function trySomething() {
  const result = await riskyTask()  // result = plain value, not a Promise
}
```

## 8. The event loop — async is not always "at the end"
- Sync code runs first — agreed
- But async callbacks run as soon as sync is clear AND they are ready
- Not all async code piles up at the very end — it runs in between sync tasks
```
runSteps() starts → Step 1 (sync) → await pauses runSteps
"This runs right away" prints      ← sync, runs immediately
500ms later → Step 2 resumes       ← async, back from queue
```

## 9. `await` unwraps a Promise value
- Without `await` you get the raw Promise object — not the value inside
- `await` pauses and pulls out the value passed to `resolve()`
```js
const content = fsp.readFile(filePath, "utf8")
// content = Promise { <pending> }  ← useless

const content = await fsp.readFile(filePath, "utf8")
// content = "Line 1\nLine 2..."    ← actual file content
```

## 10. Callbacks are old style — Promises + async/await is the modern standard
- Most new Node.js code uses Promises and `async/await`
- `util.promisify` converts old callback-style functions into Promises
- `fs.promises` is Node's pre-promisified version of the `fs` module
- Exception: callbacks/events still used when something fires multiple times (e.g. event listeners)
```js
const util = require("util")
const readFile = util.promisify(fs.readFile)  // callback → Promise
const content = await readFile("file.txt", "utf8")
```

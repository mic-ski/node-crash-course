# Day 04 — Q&A Session 2

---

## 1. `await` returns the resolved value — but you must capture it

```js
await delay(1000);              // value discarded
const msg = await delay(1000);  // value captured
```

`await` unpacks the Promise — but if you don't store the result, it's thrown away.

---

## 2. Passing a function vs calling a function

```js
setTimeout(resolve, ms)           // correct — passes resolve as a reference, called later
setTimeout(resolve("Done!"), ms)  // wrong — calls resolve immediately, passes undefined to setTimeout
```

`()` after a name means "call it now". Without `()` it's just a reference — a recipe, not the action.

---

## 3. A Promise is a passive object, not an active watcher

A Promise is like a struct that holds:
- `status`: `pending`, `fulfilled`, or `rejected`
- `value`: set when `resolve()` or `reject()` is called
- a list of callbacks to run on completion

Nothing is "watching" — it's just data. The activity happens around it.

---

## 4. `resolve` and `reject` are injected by the Promise engine

```js
function myFn(resolve, reject) {
  resolve("Done!") // resolve is just a parameter name — a placeholder
}
new Promise(myFn)  // Promise engine calls myFn with the real resolve/reject
```

`resolve` and `reject` don't exist until `new Promise()` is called and injects them. Same logic as any function receiving arguments.

---

## 5. Anonymous functions in `new Promise()` are like Python lambdas — but more powerful

```js
new Promise((resolve, reject) => { resolve("Done!") })
```

`new Promise()` takes **one argument** — a function. The arrow function is defined inline and passed as that argument. Python lambdas are one expression only; JS anonymous functions can have a full body.

---

## 6. `resolve()` is a side effect, not a return value

```js
function myFn(resolve, reject) {
  resolve("Done!") // side effect — signals the Promise is done
}
```

The Promise engine doesn't care what `myFn` returns. It only cares that `resolve()` or `reject()` is eventually called.

---

## 7. Type permissiveness — JavaScript vs Python

```js
10 / "hello" // NaN — JavaScript silently produces a bad value
```

```python
10 / "hello"  # TypeError — Python crashes immediately
```

JavaScript is permissive with types. `b !== 0` lets strings pass through silently. Always guard with `typeof` when input types matter:

```js
if (b === 0 || typeof b !== "number") {
  reject(new Error("b must be a non-zero number"));
}
```

---

## 8. A Promise-returning function without `await` gives you a sealed box

```js
const result = divide(10, 2);
console.log(result);       // Promise { 10 } — not 10
console.log(result.value); // undefined — can't access it like a property
```

Node shows you the value through the glass, but only `await` or `.then()` opens the box.

---

## 9. `.then()/.catch()` vs `async/await` with `try/catch`

```js
// verbose
divide(20, 0)
  .then(result => console.log(result))
  .catch(err => console.log(err.message));

// cleaner
async function main() {
  try {
    const result = await divide(20, 0);
    console.log(result);
  } catch (err) {
    console.log(err.message);
  }
}
```

`async/await` reads like synchronous code. That's why it was introduced.

---

## 10. Where to put `try/catch` — inside the function or at the call site?

```js
// inside — function handles its own errors
async function divide(a, b) {
  try { ... } catch (err) { ... }
}
divide(20, 0); // caller doesn't worry about errors

// at call site — caller decides what to do
async function divide(a, b) { ... } // no try/catch inside
async function main() {
  try { await divide(20, 0) } catch (err) { ... }
}
```

Use call-site handling for utility functions — different callers may want to handle errors differently.

---

## 11. Don't mix callback-style and promise-style `fs`

```js
// wrong — fsp.readFile is promise-based, doesn't take a callback
const content = await fsp.readFile(filePath, "utf8", function(err, content) { ... });

// correct
const content = await fsp.readFile(filePath, "utf8");
```

`fs.readFile` = callback style. `fs.promises.readFile` (or `fsp.readFile`) = promise style. Don't mix them.

---

## 12. Why `.catch()` fires after other `.then()` callbacks

When a Promise rejects, `.then()` is skipped and re-queued to `.catch()` — one extra hop in the callback queue. So `.catch()` always fires slightly after `.then()` callbacks registered at the same time.

---

## 13. Passing `resolve` directly to `setTimeout`

```js
setTimeout(resolve, ms)               // resolve is called directly by setTimeout
setTimeout(function() { resolve() }, ms) // wrapper calls resolve — same result
```

Both are identical. The first is more concise — same pattern as `divide(20, 2).then(console.log)`.

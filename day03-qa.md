# Day 03 — Top Lessons from Q&A

## 1. `fs.readFile` is async by its own design — not because of the callback

- `fs.readFile` is built to be asynchronous — Node hands the work to the OS and moves on immediately
- The callback is just how you *receive the result* later — it does not cause the async behavior
- Even without a callback, the file would still be read asynchronously

```js
fs.readFile(filePath, "utf8", function (err, data) {
  // this runs later — not because this function exists,
  // but because fs.readFile is async by design
  console.log(data);
});
```

---

## 2. The execution order in async code is guaranteed, not just likely

- It's not "file reading is slow, so 2 prints before 3"
- The real reason: **callbacks never interrupt synchronous code**
- Node's event loop only checks the callback queue *after* all synchronous code finishes
- Even a near-instant file read would still print in the same order

```js
console.log("1");          // sync — runs immediately
fs.readFile(..., cb);      // async — callback goes into queue
console.log("2");          // sync — runs immediately
// --- sync code done ---
// callback runs now → prints "3"
```

---

## 3. `process.argv.slice(2)` vs `process.argv[2]`

- `slice(2)` returns an **array** of everything from index 2 onward — use when you expect multiple arguments
- `[2]` returns a single **string** at index 2 — use when you expect one argument
- `path.extname`, `path.basename`, `path.dirname` all expect a string — passing an array breaks them

```js
process.argv.slice(2)   // → ["notes.txt"]  (array)
process.argv[2]         // → "notes.txt"    (string) ✓
```

Also: `![]` is `false` in JavaScript (empty array is truthy), so `if (!full)` won't work as a guard when using `slice(2)`.

---

## 4. No need to wrap a string in a template literal

- If a value is already a string, passing it directly is cleaner
- `path.basename(full, ext)` — `ext` from `path.extname()` is already a string

```js
// unnecessary
path.basename(full, `${ext}`)

// correct and clean
path.basename(full, ext)
```

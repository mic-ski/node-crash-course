// 01-sync-vs-async.js
// The core difference between synchronous and asynchronous code

// --- SYNCHRONOUS ---
// Each line waits for the previous one to finish
console.log("Sync A");
console.log("Sync B");
console.log("Sync C");
// Output: A → B → C  (always in order)

console.log("---");

// --- ASYNCHRONOUS ---
// setTimeout(callback, ms) — run a function after a delay
// This is a built-in global (available in both browser and Node)
// It does NOT block — Node starts the timer and moves on immediately

console.log("Async A");

setTimeout(function () {
  // This callback runs after ~1000ms
  // But Node does NOT wait here — it continues to "Async C" first
  console.log("Async B — I was delayed by 1 second");
}, 1000); // 1000 ms = 1 second

console.log("Async C");

// Output order: A → C → B
// "Async C" runs immediately, "Async B" runs 1 second later
//
// Why? Node uses an EVENT LOOP:
//   - Start timer
//   - Keep running other code
//   - When timer fires, run the callback

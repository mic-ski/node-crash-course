// 03-promises.js
// A Promise is an object that represents a future value
// It's either: pending → fulfilled (success) or rejected (error)
//
// Think of it like ordering food at a restaurant:
//   - You get a ticket (the Promise) — it's "pending"
//   - Later: food arrives (fulfilled) or kitchen is closed (rejected)

// --- Creating a Promise manually ---
// new Promise((resolve, reject) => { ... })
//   resolve(value) — call this when work succeeds
//   reject(error)  — call this when work fails

function wait(ms) {
  // Returns a Promise that fulfills after `ms` milliseconds
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve("Done waiting " + ms + "ms"); // success — pass a value
    }, ms);
  });
}

// --- Using a Promise with .then() and .catch() ---
// .then(callback) — runs when the promise fulfills
// .catch(callback) — runs when the promise rejects

console.log("Before wait");

wait(1000).then(function (result) {
  // result = whatever was passed to resolve()
  console.log("Result:", result); // → Done waiting 1000ms
});

console.log("After wait() call — still async, runs first!");

// --- A Promise that rejects ---
function riskyTask(succeed) {
  return new Promise(function (resolve, reject) {
    if (succeed) {
      resolve("Task succeeded!");
    } else {
      reject(new Error("Task failed!")); // always pass an Error object
    }
  });
}

riskyTask(false)
  .then(function (result) {
    console.log("Success:", result);
  })
  .catch(function (err) {
    // If we skip .catch(), an unhandled rejection crashes Node
    console.log("Caught error:", err.message);
  });

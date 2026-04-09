// 04-async-await.js
// async/await — the modern, readable way to work with Promises
//
// async function — a function that always returns a Promise
// await          — pause HERE until this Promise settles, then give me the value
//
// await can only be used INSIDE an async function

function wait(ms) {
  return new Promise(function (resolve) {
    setTimeout(function () { resolve(); }, ms);
  });
}

// --- Basic async/await ---
async function runSteps() {
  console.log("Step 1");
  await wait(500);         // pause 500ms — but only this function pauses, not Node
  console.log("Step 2");   // runs after 500ms
  await wait(500);
  console.log("Step 3");   // runs after another 500ms
}

runSteps(); // async functions return a Promise — you can call them like this

// Code outside the async function keeps running immediately
console.log("This runs right away, before any steps complete");

// --- Error handling with async/await ---
// Use try/catch — same as Python
function riskyTask(succeed) {
  return new Promise(function (resolve, reject) {
    if (succeed) resolve("OK");
    else reject(new Error("Something went wrong"));
  });
}

async function trySomething() {
  try {
    const result = await riskyTask(true); // this will throw
    console.log("Result:", result);
  } catch (err) {
    // Without try/catch, an await rejection crashes Node (unhandled rejection)
    console.log("Caught:", err.message);
  }
}

trySomething();

// --- Python analogy ---
// Python:
//   async def run():
//       await asyncio.sleep(1)
//
// JavaScript:
//   async function run() {
//       await wait(1000);
//   }

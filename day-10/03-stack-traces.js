// 03-stack-traces.js
// Run in Node.js: node day-10/03-stack-traces.js
//
// A stack trace is the list of function calls that led to the crash.
// Read it BOTTOM UP to understand how the program got to the error.

function add(a, b) {
  // Intentionally crash here to generate a stack trace
  throw new Error("Something went wrong in add()");
  // "throw" creates an error manually — like raising an exception in Python
}

function calculate(x, y) {
  return add(x, y); // <- calls add(), which throws
}

function run() {
  return calculate(1, 2); // <- calls calculate()
}

// Wrap in try/catch so the program doesn't actually crash
// try/catch = "attempt this, and if it fails, catch the error"
try {
  run(); // <- entry point
} catch (err) {
  // err is the Error object that was thrown
  console.log("--- Error caught ---");
  console.log("Message:", err.message); // string: "Something went wrong in add()"
  console.log("\nFull stack trace:");
  console.log(err.stack);
  // The stack trace will show:
  //   Error: Something went wrong in add()
  //       at add (03-stack-traces.js:10)      <- where it crashed
  //       at calculate (03-stack-traces.js:15) <- called by calculate
  //       at run (03-stack-traces.js:19)       <- called by run
  //       at ...                               <- called at the try block
  //
  // Read bottom-up: run → calculate → add → CRASH
}

// How to read a stack trace:
// 1. The FIRST LINE is the error type and message.  Read this carefully.
// 2. The lines below show the call chain — your code files are the important ones.
// 3. Lines with "node:internal" or "node_modules" are usually not your bug.
// 4. Find YOUR file name in the trace — that's where to look.

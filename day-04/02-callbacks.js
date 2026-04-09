// 02-callbacks.js
// Callbacks: the original way to handle async results in Node
// A callback is just a function you pass to another function,
// saying: "call this when you're done"

const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.txt");

// First, write a file to read back
fs.writeFile(filePath, "Hello from data.txt!\nLine 2\nLine 3\n", function (err) {
  // This callback runs when writeFile finishes
  if (err) {
    console.log("Write error:", err.message);
    return; // stop if something went wrong
  }

  console.log("File written. Now reading...");

  // Read it back — nested inside the write callback
  // because we must wait for the write to finish first
  fs.readFile(filePath, "utf8", function (err, data) {
    if (err) {
      console.log("Read error:", err.message);
      return;
    }

    console.log("File content:");
    console.log(data);

    // If we needed to do MORE async work here, we'd nest AGAIN
    // This nesting pattern is called "CALLBACK HELL" — it gets messy fast:
    //
    // doA(function() {
    //   doB(function() {
    //     doC(function() {
    //       doD(function() {
    //         // hard to read and maintain
    //       });
    //     });
    //   });
    // });
    //
    // Promises (next file) solve this problem.
  });
});

console.log("writeFile called — waiting for callbacks...");

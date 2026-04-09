// 05-write-async.js
// Writing a file asynchronously using a callback

const fs = require("fs");
const path = require("path");

const outputPath = path.join(__dirname, "async-output.txt");

const textToWrite = "Written asynchronously!\nNode.js is non-blocking by default.\n";

console.log("1 — Starting async write");

// fs.writeFile(path, content, callback)
// callback receives one argument: err (null if successful)
fs.writeFile(outputPath, textToWrite, function (err) {
  if (err) {
    console.log("Error writing file:", err.message);
    return;
  }
  console.log("3 — File written successfully to:", outputPath);

  // It's common to nest the next operation inside the callback
  // so you know the file exists before trying to read it
  fs.readFile(outputPath, "utf8", function (err, data) {
    if (err) {
      console.log("Error reading back:", err.message);
      return;
    }
    console.log("4 — Read back the file:");
    console.log(data);
  });
});

console.log("2 — After writeFile call (file not done yet!)");

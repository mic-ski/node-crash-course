const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

fs.readFile(filePath, "utf8", function (err, data) {
  if (err) {
    console.log("Error reading file:", err.message);
    return; // stop here if there was an error
  }
  console.log("Starting...");
  const lines = data.split("\n");
  let count = 0;
  while (count < lines.length) {
    console.log(`Line no ${count}:`, lines[count]);
    count++;
  }
});

console.log("Called readFile...");

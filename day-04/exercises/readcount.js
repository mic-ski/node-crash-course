const fs = require("fs");
const path = require("path");
const fsp = fs.promises;

async function readAndCount(filename) {
  const filePath = path.join(__dirname, filename);
  try {
    const content = await fsp.readFile(filePath, "utf8");
    const lines = content.split("\n").filter(function (line) {
      return line.length > 0; // ignore empty lines at end of file
    });
    console.log("Lines in", filename + ":", lines.length);
  } catch (err) {
    console.log("Could not read file:", err.message);
  }
}

readAndCount("input.txt");
readAndCount("missing.txt"); 

// const filePath = path.join(__dirname, "input.txt");

// async function readAndCount() {
//   const content = await fsp.readFile(filePath, "utf8");
//   // no callback
//   const lines = content.split("\n");
//   let count = 0;
//   while (count < lines.length) {
//     console.log(`Line no ${count + 1}:`, lines[count]);
//     count++;
//   }
// }

// async function main() {
//   try {
//     await readAndCount();
//   } catch (err) {
//     console.log("Error:", err.message);
//   }
// }

// main();

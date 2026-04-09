const fs = require("fs");
const path = require("path")

const filePath = path.join(__dirname, "notes.txt");
const content = fs.readFileSync(filePath, "utf8");
const lines = content.split("\n");

let count = 0;
while (count < lines.length) {
  console.log(`Line no ${count}:`, lines[count]);
  count++;
}
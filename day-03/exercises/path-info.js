const fs = require("fs");
const path = require("path")

const full = process.argv[2];

if (!full) {
  console.log("Usage: node path-info.js <filepath>");
  process.exit(1);
}

const ext = path.extname(full)
console.log("Basename without ext:", ext);
console.log("Extension:", ext);
console.log("Directory:", path.dirname(full));   

//Run it like: node path-info.js /some/folder/notes.txt
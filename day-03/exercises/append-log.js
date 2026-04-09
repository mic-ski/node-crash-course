const fs = require("fs");
const path = require("path")

const filePath = path.join(__dirname, "log.txt");
const today = Date().toString()
fs.writeFileSync(filePath, `${today}\n`, { flag: "a" });

console.log("File written to:", filePath);

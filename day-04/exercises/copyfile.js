const fs = require("fs");
const path = require("path");
const fsp = fs.promises;

async function copyFile1(src, dest) {
  const filePathSrc = path.join(__dirname, src);
  const filePathDest = path.join(__dirname, dest);
  try {
    const content = await fsp.readFile(filePathSrc, "utf8");
    await fsp.writeFile(filePathDest, content);
    console.log("Copied", src, "→", dest);

  } catch (err) {
    console.log("Could not read file:", err.message);
  }
}

copyFile1("input1.txt", "copied.txt");

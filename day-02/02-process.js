// 02-process.js
// Run with: node 02-process.js
// Also try: node 02-process.js hello world
// Topic: the process object — Node's window into the running program

// process is a global object in Node. No import needed.

// process.platform → what OS is running (string: 'win32', 'linux', 'darwin')
console.log("Platform:", process.platform);

// process.version → which version of Node.js is running (string)
console.log("Node version:", process.version);

// process.argv → an array of command-line arguments
// argv[0] = path to node.exe
// argv[1] = path to this script
// argv[2+] = your own arguments
console.log("All arguments:", process.argv);

// Grab just the arguments you passed (skip the first two)
const myArgs = process.argv.slice(2); // .slice(2) cuts off the first 2 items
console.log("Your arguments:", myArgs);

// Example: node 02-process.js hello world
// → Your arguments: [ 'hello', 'world' ]

// process.exit() → stops the program immediately
// process.exit(0) means "success", process.exit(1) means "error"
// (commented out so the script doesn't stop early)
// process.exit(0);

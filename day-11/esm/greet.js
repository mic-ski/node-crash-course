// esm/greet.js — solution for Exercise 3
// ES Module — works because esm/package.json has "type": "module"

export function greet(name) {
  return "Hello, " + name + "!"; // returns a string
}

export const DEFAULT_NAME = "World";

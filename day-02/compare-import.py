# compare-import.py
# Run with: python compare-import.py
# Purpose: compare Python's import system with Node's require()

# --- Python side ---

# In Python, you import from a module using 'import' or 'from ... import'
import math  # built-in module (like Node's built-in modules)

print(math.sqrt(16))   # → 4.0
print(math.floor(3.9)) # → 3

# 'from math import sqrt' is similar to Node's destructuring:
# const { sqrt } = require('math')  ← Node equivalent (not real, just for comparison)
from math import sqrt
print(sqrt(25))  # → 5.0

# --- Key comparison table ---
# Python                        | Node.js
# ------------------------------|-------------------------------
# import math                   | const math = require('./math')
# from math import sqrt         | const { sqrt } = require('./math')
# def add(a,b): return a+b      | function add(a,b) { return a+b; }
# (no explicit export needed)   | module.exports = add
#
# In Python, any .py file can be imported.
# In Node, a .js file must explicitly set module.exports to share something.

# Day 07 — Top Lessons from Q&A

## 1. `return` in a route handler stops the function, not the process

- Without `return`, the function keeps running after `res.json()` and tries to send a second response — Express crashes
- `return res.json(...)` sends the response and exits the function immediately
- It's a guard clause — not stopping Node, just stopping this function

```js
if (!q) {
  return res.status(400).json({ error: "Missing q" }); // exit here
}
res.json({ result: q.toUpperCase() }); // only runs if q exists
```

---

## 2. `.filter()` vs `.find()`

- `.filter()` — returns an **array** of all matches
- `.find()` — returns the **first matching item** directly, or `undefined` if nothing matches

```js
const nums = [1, 2, 3, 2];

nums.filter(n => n === 2)  // [2, 2]  ← array
nums.find(n => n === 2)    // 2       ← just the first one
```

---

## 3. URL params always come in as strings

- `req.params.id` is `"3"` (string), not `3` (number)
- Use `Number()` to convert before comparing against numeric data
- Use `isNaN()` to catch failed conversions like `Number("abc")` → `NaN`

```js
const id = Number(req.params.id); // "3" → 3
if (isNaN(id)) { return res.status(400).json({ error: "Invalid id" }); }
```

---

## 4. `=== "true"` converts a query string to a boolean

- Query params always arrive as strings — even `?active=true` gives you the string `"true"`
- Comparing with `=== "true"` gives a real boolean `true` or `false`
- `?active=1`, `?active=yes`, `?active=` all produce `false` — only exact `"true"` works

```js
const wantActive = req.query.active === "true"; // "true" → true, anything else → false
```

---

## 5. `NaN` and falsy values

- `NaN` = "Not a Number" — result of a failed number conversion
- `NaN === NaN` is `false` — use `isNaN()` to check for it
- Common falsy values: `NaN`, `undefined`, `null`, `""`, `0`, `false`
- Any object (even `{}`) is truthy — so `!country` only triggers when `.find()` returned `undefined`

---

## 6. Route params vs query params

- **Route params** (`/:id`) — identify a specific resource, anywhere in the path, accessed via `req.params`
- **Query params** (`?key=value`) — always at the end of the URL after `?`, accessed via `req.query`
- Query params modify/filter **what the route returns** — they act on the endpoint's result
- Route params select/identify which resource you're targeting

```
/users/:id/posts?sort=date&limit=10
    ↑                ↑
"which user"    "how to return the posts"
```

You can use both at once:
```js
// URL: /users/42/posts?limit=10
req.params.id      // "42"
req.query.limit    // "10"
```

---

## 7. When to use route params vs query params (design rule)

- **Route params** — when the value *identifies* something (it belongs in the path)
- **Query params** — when the value is an optional input or filter

```
/users/42          ← params: "give me user 42"
/users?role=admin  ← query:  "filter users by role"
/calc?a=2&b=3      ← query:  "inputs to a calculation"
```

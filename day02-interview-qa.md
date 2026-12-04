# Day 2: JavaScript Interview Questions and Answers

Topics: conditions, loops, functions, scope, closures, hoisting.
Every code example here was run in Node and the outputs are real.

---

## 1. When do you use `if/else`, the ternary operator and `switch`?

- **`if / else if / else`:** for general decisions, especially with ranges or many different conditions.
- **Ternary `condition ? a : b`:** when you want to pick one **value** from two options. It is an expression, so you can store its result in a variable.
- **`switch`:** when you compare **one value** against many fixed options (like browser names).

```js
const score = 85;
const grade = score >= 90 ? "A" : score >= 75 ? "B" : "C";   // "B"

switch ("firefox") {
  case "chromium": console.log("Chrome engine"); break;
  case "firefox":  console.log("Firefox engine"); break;
  default:         console.log("Unknown");
}
```

**Tip:** do not chain many ternaries. It becomes hard to read. Use `if/else` instead.

---

## 2. Why do we write `break` in a `switch`? Does `switch` use `==` or `===`?

Without `break`, JavaScript keeps running the next case too. This is called **fall-through**.

```js
switch (1) {
  case 1:
    console.log("one");
  case 2:
    console.log("two");   // also runs, because there was no break
    break;
}
// one
// two
```

`switch` uses **strict equality (`===`)**. So the type must match:

```js
switch ("5") {
  case 5: console.log("match"); break;
  default: console.log("no match");   // this runs
}
```

Fall-through is useful on purpose when several cases do the same thing (`case "sat": case "sun":`).

---

## 3. What is the difference between `for`, `while` and `do...while`?

- **`for`:** use when you know how many times to repeat.
- **`while`:** use when you repeat **until a condition becomes false**. The condition is checked **before** each round.
- **`do...while`:** the body runs **at least once**, because the condition is checked **after** the round.

```js
let d = 10;
do {
  console.log("runs once, d =", d);
  d++;
} while (d < 10);   // false, but the body already ran once
```

In a `while` loop, remember to change the variable inside the loop. Otherwise you get an infinite loop.

---

## 4. What is the difference between `break` and `continue`?

- **`break`:** stops the **whole loop**.
- **`continue`:** skips the **current round only** and goes to the next round.

```js
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;   // skip even numbers
  if (i > 7) break;            // stop completely after 7
  console.log(i);              // 1 3 5 7
}
```

To break out of an outer loop from an inner loop, use a label: `break outer;`.

---

## 5. What is the difference between `for...of` and `for...in`?

- **`for...of`:** loops over **values**. Use it for arrays and strings.
- **`for...in`:** loops over **keys** (property names). Use it for plain objects.

```js
for (const b of ["chromium", "firefox"]) console.log(b);   // chromium, firefox

const test = { name: "Login", status: "passed" };
for (const key in test) console.log(key, test[key]);        // name Login, status passed
```

Two traps:
- On an array, `for...in` gives the index as a **string** (`"0"`, `"1"`), not a number. Do not use it for arrays.
- `for...of` on a plain object throws `TypeError: o is not iterable`. For objects use `Object.keys()`, `Object.values()` or `Object.entries()`.

---

## 6. What is the difference between a function declaration and a function expression?

```js
// Declaration
function add(a, b) { return a + b; }

// Expression (function stored in a variable)
const subtract = function (a, b) { return a - b; };
```

The big difference is **hoisting**:

- A **declaration** is fully hoisted. You can call it **before** it is written.
- An **expression** is not. The variable exists, but the function is not assigned yet.

```js
multiply(3, 4);                       // works: 12
function multiply(a, b) { return a * b; }

early();                              // TypeError: early is not a function
var early = function () {};
```

With `let` or `const`, calling early gives a `ReferenceError` (Temporal Dead Zone) instead.

---

## 7. What is an arrow function? How is it different from a normal function?

An arrow function is a shorter way to write a function.

```js
const square = (n) => n * n;                  // one expression: no { } and no return needed
const sayHi = () => "Hi";                     // no parameters: empty ()
const makeUser = (name) => ({ name, active: true });   // returning an object needs ( )
```

Differences from a normal function:

- Shorter syntax with an automatic `return` for one-line bodies.
- It does **not** have its own `this` (it uses the `this` of the place where it was written). We will study `this` on Day 5.
- It does **not** have its own `arguments` object.
- It **cannot** be used with `new`:

```js
const Arrow = () => {};
new Arrow();   // TypeError: Arrow is not a constructor
```

**Tip:** arrow functions are great for short callbacks. Use normal functions when you need `this` or `arguments`.

---

## 8. What is the difference between parameters and arguments? When do default parameters apply?

- **Parameters:** the names in the function definition: `function add(a, b)`.
- **Arguments:** the actual values you pass when calling: `add(2, 3)`.

JavaScript does not check the count:

```js
function show(a, b) { console.log(a, b); }
show(1);          // 1 undefined   (missing = undefined)
show(1, 2, 3);    // 1 2           (extra are ignored)
```

A default parameter is used **only when the argument is `undefined`** (missing). It is **not** used for `null`:

```js
function login(user, role = "guest") { return `${user} as ${role}`; }
login("harender");        // "harender as guest"
login("x", undefined);    // "x as guest"
login("x", null);         // "x as null"
```

---

## 9. What are rest parameters? How are they different from the `arguments` object?

Rest parameters (`...name`) collect all remaining arguments into a **real array**.

```js
function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
sumAll(1, 2, 3, 4);   // 10
```

`arguments` is the old way. It only exists in normal functions (not arrow functions) and it is **array-like, not a real array**, so array methods do not work on it:

```js
function f() { return Array.isArray(arguments); }
f(1, 2);   // false
```

**Tip:** always prefer rest parameters in modern code.

---

## 10. What is a callback and what is a higher-order function?

In JavaScript, functions are **values**. You can store them in variables, pass them as arguments and return them from other functions.

- **Callback:** a function you pass to another function to be called later.
- **Higher-order function:** a function that **takes** a function as an argument or **returns** a function.

```js
function applyOp(a, b, op) {   // higher-order function
  return op(a, b);
}
applyOp(6, 3, (x, y) => x / y);   // 2   (the arrow function is the callback)
applyOp(6, 3, (x, y) => x + y);   // 9
```

You will see callbacks everywhere: array methods (`map`, `filter`), timers and event handlers. Playwright also uses them in `test("name", async ({ page }) => { ... })`.

---

## 11. What is scope? What is lexical scope?

**Scope** decides where a variable can be used:

- **Global scope:** visible everywhere.
- **Function scope:** visible only inside the function.
- **Block scope** (`let`, `const`): visible only inside the `{ }` block.

**Lexical scope** means a function can use variables from the place where it was **written** (its outer functions), not where it is called. Inner functions see outer variables, but outer functions cannot see inner variables.

```js
const globalVar = "global";
function outerFn() {
  const outerVar = "outer";
  function innerFn() {
    console.log(globalVar, outerVar);   // global outer
  }
  innerFn();
}
outerFn();
```

---

## 12. What is a closure?

A closure is a function that **remembers the variables from the place where it was created**, even after the outer function has finished.

```js
function makeCounter() {
  let count = 0;           // private: nobody outside can touch it
  return () => {
    count++;
    return count;
  };
}
const c1 = makeCounter();
const c2 = makeCounter();
console.log(c1(), c1(), c1(), c2());   // 1 2 3 1
```

`c1` and `c2` each keep their own `count`. Closures are used for private data, counters, factories and callbacks that need to remember something.

**Interview answer:** "A closure is a function bundled with its surrounding variables, so it can use them later."

---

## 13. What is an IIFE and why is it used?

IIFE = **Immediately Invoked Function Expression**. It is a function that is created and run in the same moment.

```js
(function () {
  console.log("runs right away");
})();
```

It was used to create a private scope, so variables inside do not leak into the global scope. Today, `let`, `const` and modules solve most of this, but you still see IIFEs in older code and in interviews.

---

## 14. What will this print, and how do you fix it?

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

It prints `3 3 3`.

**Why:**
- `var` is function-scoped, so there is **one single `i`** shared by all rounds.
- `setTimeout` runs its code **after** the loop finishes. By then `i` is `3`.

**Fix:** use `let`. It creates a **new `j` for every round**, so each callback remembers its own value:

```js
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log(j), 0);
}
// 0 1 2
```

---

## 15. What is recursion? What is a base case?

Recursion is when a function **calls itself**. A **base case** is the condition where it stops calling itself.

```js
function factorial(n) {
  if (n <= 1) return 1;          // base case
  return n * factorial(n - 1);   // recursive case
}
factorial(5);   // 120
```

Without a base case, the function calls itself forever until the call stack is full:

```js
function infinite() { return infinite(); }
infinite();   // RangeError: Maximum call stack size exceeded
```

**Tip:** every recursive function needs a base case, and each call must move closer to it.

---

## Bonus quick facts

- `function.length` counts the parameters **before** the first default or rest parameter. `add(a, b)` is `2`, `login(user, role = "guest")` is `1`, `sumAll(...numbers)` is `0`.
- A function with no `return` gives back `undefined`.
- `return` followed by a **new line** returns `undefined`, because JavaScript adds a semicolon automatically. Always start the returned value on the same line as `return`.

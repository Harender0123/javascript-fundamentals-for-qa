# Day 1: JavaScript Interview Questions and Answers

**Topics:** variables, scope, hoisting, strict mode, data types, type conversion, equality, operators, strings, numbers and Math.

**38 questions + 20 output-prediction puzzles.** Every code example was run in Node and the outputs shown here are the real outputs.

## How to use this file

1. Read the question and **answer it out loud** in your own words before reading the answer.
2. Compare. Learn the **Short answer**. That is what you say first in an interview.
3. Then read the explanation and run the example yourself.
4. Do the 20 puzzles at the end **with a pen**, then check.

**Interview tip:** give the short answer in one or two sentences, then add one small example. Interviewers like clear, short answers more than long theory.

## Contents

- [Part 1: Variables and scope (Q1-Q5)](#part-1-variables-and-scope)
- [Part 2: Data types (Q6-Q14)](#part-2-data-types)
- [Part 3: Type conversion and equality (Q15-Q21)](#part-3-type-conversion-and-equality)
- [Part 4: Operators (Q22-Q27)](#part-4-operators)
- [Part 5: Strings (Q28-Q34)](#part-5-strings)
- [Part 6: Numbers and Math (Q35-Q38)](#part-6-numbers-and-math)
- [Part 7: Output puzzles (20)](#part-7-output-prediction-puzzles)

---

# Part 1: Variables and scope

## 1. What is the difference between `let`, `const` and `var`?

**Short answer:** `var` is function-scoped and old. `let` and `const` are block-scoped. `const` cannot be re-assigned. Use `const` by default, `let` when the value must change, and avoid `var`.

| | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function | Block `{ }` | Block `{ }` |
| Re-assign? | Yes | Yes | No |
| Re-declare in same scope? | Yes | No (SyntaxError) | No (SyntaxError) |
| Hoisting | Hoisted, value is `undefined` | Hoisted, but in Temporal Dead Zone | Same as `let` |
| Must have a value at declaration? | No | No | Yes |

```js
function demo() {
  if (true) {
    var a = 1;     // belongs to the whole function
    let b = 2;     // belongs only to this { } block
    const c = 3;   // same as let
  }
  return [a, typeof b, typeof c];
}
console.log(demo());   // [ 1, 'undefined', 'undefined' ]
```

`b` and `c` do not exist outside the block, so `typeof b` gives `"undefined"`.

**Common mistake:** thinking `const` makes a value "frozen". It only stops re-assignment (see Q2).

---

## 2. Why can we change the values inside a `const` object? How do we stop it?

**Short answer:** `const` locks the variable, not the object. The variable holds an address, and `const` only stops you from putting a different address in it. The object's content can still change.

Think of a house address. `const` fixes the address, but you can still change the furniture inside the house.

```js
const person = { city: "Delhi" };
person.city = "Noida";            // allowed
person = { city: "Pune" };        // TypeError: Assignment to constant variable.
```

To stop changes inside the object, use `Object.freeze()`:

```js
const cfg = Object.freeze({ env: "qa", opts: { retries: 1 } });

cfg.env = "prod";
// TypeError: Cannot assign to read only property 'env' of object '#<Object>'
// (in strict mode. Without strict mode it is silently ignored.)

cfg.opts.retries = 5;
console.log(cfg.opts.retries);    // 5  (nested object is NOT frozen)
```

**Follow-up:** `Object.freeze` is **shallow**. It freezes only the first level. Nested objects need to be frozen separately.

---

## 3. What is hoisting? What is the Temporal Dead Zone (TDZ)?

**Short answer:** Before running the code, JavaScript scans each scope and registers all declarations. It feels as if they are moved to the top. `var` is hoisted with the value `undefined`. `let` and `const` are hoisted too, but cannot be used before their declaration line. That blocked period is the TDZ.

```js
console.log(a);    // undefined   (var: hoisted, value not set yet)
var a = 5;

console.log(tdz);  // ReferenceError: Cannot access 'tdz' before initialization
let tdz = 1;
```

Function declarations are hoisted **completely**, so you can call them before they are written. Function expressions are not (see Day 2).

`typeof` on a variable that was **never declared** is safe and returns `"undefined"`:

```js
console.log(typeof notDeclaredAnywhere);   // "undefined"
```

But `typeof` on a variable in its TDZ throws a `ReferenceError`.

**Interview answer for TDZ:** "It is the time between the start of the scope and the line where a `let` or `const` is declared. Accessing the variable in that time throws a ReferenceError."

---

## 4. What is shadowing?

**Short answer:** Shadowing is when a variable in an inner scope has the **same name** as a variable in an outer scope. The inner one hides the outer one inside its block. The outer one is not changed.

```js
let x = 10;
{
  let x = 20;
  console.log("inner x:", x);   // 20
}
console.log("outer x:", x);     // 10
```

**Common mistake:** shadowing by accident makes bugs hard to find. Use clear, different names.

---

## 5. What is strict mode and why do we use it?

**Short answer:** Strict mode is a stricter version of JavaScript, turned on with `"use strict";` at the top of a file or function. It turns silent mistakes into real errors.

What changes (all verified):

```js
"use strict";

x = 5;
// ReferenceError: x is not defined
// (without strict mode, this silently creates a global variable)

const s = "hi";
s[0] = "J";
// TypeError: Cannot assign to read only property '0' of string 'hi'
// (without strict mode, ignored silently)

function f() { return this; }
console.log(f());   // undefined  (without strict mode it is the global object)
```

Other rules: duplicate parameter names are not allowed, and `delete` on plain variables is an error.

**Good to know:** ES modules and classes are strict **automatically**. TypeScript files are modules, so you rarely need to write `"use strict"` yourself in modern projects.

---

# Part 2: Data types

## 6. What are the 7 primitive types? What counts as an object?

**Short answer:** The 7 primitives are `string`, `number`, `boolean`, `null`, `undefined`, `bigint` and `symbol`. Everything else (arrays, functions, dates, regex, class instances) is an object.

Primitives are immutable and are copied by value.

`typeof` results for common things:

```js
typeof function () {}   // "function"   (functions are objects, but typeof has a special answer)
typeof class {}         // "function"   (a class is a function underneath)
typeof []               // "object"
typeof new Date()       // "object"
typeof /a/              // "object"
```

**Follow-up:** `typeof` is not a perfect tool. To check arrays use `Array.isArray()`, and to check `null` use `=== null`.

---

## 7. What is the difference between primitive and reference types? Why is `{} === {}` false?

**Short answer:** A primitive variable holds the **value itself**, so copying makes an independent copy. An object variable holds an **address** (reference), so copying copies the address and both variables point to the same object. `===` compares addresses for objects, and two separate `{}` have different addresses.

```js
let p1 = 10;
let p2 = p1;
p2 = 20;
console.log(p1, p2);          // 10 20   (independent copies)

const o1 = { n: 1 };
const o2 = o1;
o2.n = 99;
console.log(o1.n);            // 99      (same object)

console.log({} === {});       // false   (two different objects)
console.log(o1 === o2);       // true    (same address)
```

**Follow-up:** To compare content, compare fields one by one, or use `JSON.stringify` for simple data. In Playwright tests, `expect(a).toBe(b)` checks identity (like `Object.is`), while `expect(a).toEqual(b)` checks the content.

---

## 8. What is the difference between `null` and `undefined`?

**Short answer:** `undefined` means "no value has been given" and JavaScript sets it automatically. `null` means "empty on purpose" and a developer sets it by hand.

`undefined` appears when: a variable is declared without a value, you read a missing object property, a function has no `return`, or you pass fewer arguments than parameters.

```js
let notSet;                       // undefined
const nothing = null;             // null
console.log(null == undefined);   // true   (loosely equal)
console.log(null === undefined);  // false  (different types)
```

**Tip:** use `null` when you want to say "intentionally no value". Do not assign `undefined` by hand.

---

## 9. What does `typeof null` return and why?

**Short answer:** It returns `"object"`. This is a bug from the first version of JavaScript (1995). In that old engine, values had a small type tag and `null` was stored as an empty address, which matched the tag for objects. It was never fixed because fixing it would break millions of old websites.

`null` is actually a primitive. To check for `null`:

```js
value === null
```

---

## 10. Explain `NaN`: its type, why `NaN === NaN` is false, and how to check for it.

**Short answer:** `NaN` means "Not a Number", but its type is `number`. It is the result of a failed math operation. By the standard rule for decimal numbers (IEEE 754), `NaN` is not equal to anything, even itself. Use `Number.isNaN()` to check.

```js
console.log(typeof NaN);         // "number"
console.log(NaN === NaN);        // false
console.log(Number.isNaN(NaN));  // true
console.log(Object.is(NaN, NaN)); // true
```

Do **not** use the old global `isNaN()`. It converts the value to a number first, which gives confusing answers:

```js
isNaN("abc");          // true   (looks right, but "abc" is a string, not the NaN value)
isNaN("");             // false  (Number("") is 0)
isNaN(undefined);      // true
isNaN(null);           // false
Number.isNaN("abc");   // false  (correct: "abc" is not the value NaN)
```

---

## 11. Is JavaScript statically or dynamically typed? Strongly or weakly typed?

**Short answer:** JavaScript is **dynamically typed** (the type belongs to the **value**, not the variable, and is checked while running) and **weakly typed** (it converts types automatically).

```js
let v = 5;
v = "five";
console.log(typeof v);                  // "string"  (same variable, new type)

console.log("5" * 2, "5" + 2, true + true);   // 10 52 2   (automatic conversion)
```

**Compare with Java:** Java is statically and strongly typed. You declare `int x = 5;` and cannot put a string in it. TypeScript adds static types on top of JavaScript, which is why we will learn it next.

---

## 12. What is `Number.MAX_SAFE_INTEGER`? What is `BigInt`?

**Short answer:** JavaScript numbers are 64-bit decimals, so whole numbers are exact only up to `Number.MAX_SAFE_INTEGER` (9007199254740991, which is 2^53 - 1). Above it, results become wrong. `BigInt` stores whole numbers of any size exactly.

```js
console.log(Number.MAX_SAFE_INTEGER);       // 9007199254740991
console.log(Number.MAX_SAFE_INTEGER + 2);   // 9007199254740992   (wrong! should end with 993)
console.log(9007199254740991n + 2n);        // 9007199254740993n  (BigInt is exact)
```

BigInt rules:

```js
console.log(typeof 10n);    // "bigint"
console.log(10n === 10);    // false  (different types)
console.log(10n == 10);     // true   (loose equality converts)
1n + 1;                     // TypeError: Cannot mix BigInt and other types, use explicit conversions
console.log(BigInt(10) * 3n);   // 30n
```

**Where it matters:** large IDs, account numbers or timestamps in nanoseconds. Many systems send big IDs as **strings** for this reason.

---

## 13. What is a `Symbol`?

**Short answer:** A `Symbol` is a primitive that is always **unique**. It is mostly used as a hidden property key.

```js
console.log(Symbol("a") === Symbol("a"));   // false  (every Symbol is unique)

const id = Symbol("id");
const user = { name: "a", [id]: 1 };
console.log(Object.keys(user));   // [ 'name' ]   (Symbol keys are skipped)
console.log(user[id]);            // 1
console.log(id.toString());       // Symbol(id)
console.log(id.description);      // id
```

You will rarely write Symbols in test automation, but it is the 7th primitive type, so interviewers ask about it.

---

## 14. Why is `0.1 + 0.2` not `0.3`? How do you compare decimals correctly?

**Short answer:** Computers store decimals in binary. Numbers like `0.1` cannot be stored exactly in binary, just like `1/3` cannot be written exactly in decimal. A tiny error appears. This happens in Java and most languages too.

```js
console.log(0.1 + 0.2);                                 // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);                         // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true  (compare with tolerance)
console.log((0.1 + 0.2).toFixed(2));                    // "0.30" (string, for display)
console.log((10 + 20) / 100);                           // 0.3    (use whole numbers, then divide)
```

**Best practice for money:** store amounts in the smallest unit (paise or cents) as whole numbers and divide only for display.

---

# Part 3: Type conversion and equality

## 15. What is the difference between `==` and `===`?

**Short answer:** `==` converts types first and then compares. `===` compares value **and** type with no conversion. Always use `===`.

```js
console.log(5 == "5");          // true
console.log(5 === "5");         // false
console.log(0 == "");           // true
console.log(0 == "0");          // true
console.log("" == "0");         // false   (not transitive!)
console.log(null == false);     // false
console.log(undefined == null); // true
console.log(NaN == NaN);        // false
```

Notice `0 == ""` and `0 == "0"` are true, but `"" == "0"` is false. This is why `==` is dangerous.

**The one accepted use:** `value == null` checks for both `null` and `undefined` in one go.

---

## 16. Why are `"5" + 3` and `"5" - 3` different?

**Short answer:** `+` does two jobs: add numbers and join strings. If either side is a string, it joins. `-`, `*` and `/` do only math, so they convert both sides to numbers.

```js
console.log("5" + 3);        // "53"
console.log("5" - 3);        // 2
console.log("5" * "2");      // 10
console.log("10" / "2");     // 5
console.log("a" - 1);        // NaN
console.log(5 + 3 + "5");    // "85"    (left to right: 5+3=8, then "8"+"5")
console.log("5" + 3 + 5);    // "535"   (string from the start, so everything joins)
console.log(+"3" + +"4");    // 7       (unary + turns strings into numbers)
console.log("3" + 4 * 5);    // "320"   (* first: 4*5=20, then "3"+20)
```

---

## 17. What is the difference between `Number()`, `parseInt()`, `parseFloat()` and unary `+`?

**Short answer:** `Number()` and unary `+` convert the **whole** string and return `NaN` if any part is invalid. `parseInt()` and `parseFloat()` read from the left and **stop at the first invalid character**.

| Input | `Number()` | `parseInt()` |
|---|---|---|
| `"42px"` | `NaN` | `42` |
| `"42"` | `42` | `42` |
| `""` (empty) | `0` | `NaN` |
| `" 12 "` | `12` | `12` |
| `"12.9"` | `12.9` | `12` |
| `"0x1F"` | `31` | `31` |
| `"1e3"` | `1000` | `1` |

```js
console.log(Number("42px"), parseInt("42px"), +"42");                     // NaN 42 42
console.log(Number(""), parseInt(""), Number(" 12 "));                    // 0 NaN 12
console.log(Number(null), Number(undefined));                             // 0 NaN
console.log(parseInt("0x1F"), Number("0x1F"), parseInt("1e3"), Number("1e3")); // 31 31 1 1000
console.log(parseFloat("1.5.5"), parseInt("12.9"), Math.trunc("12.9"));   // 1.5 12 12
```

**Tips:** use `parseFloat` when you need decimals from text like `"3.14abc"`. Always pass the base to `parseInt`, like `parseInt("08", 10)`. For strict checking (like validating user input), prefer `Number()`.

---

## 18. Which are the 8 falsy values? What truthy values surprise people?

**Short answer:** The 8 falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`. Everything else is truthy.

```js
console.log([false, 0, -0, 0n, "", null, undefined, NaN].map(Boolean));
// every item is false
```

Surprising truthy values:

```js
Boolean("0");        // true   (non-empty string)
Boolean("false");    // true
Boolean(" ");        // true   (a space is not empty)
Boolean([]);         // true   (empty array)
Boolean({});         // true   (empty object)
Boolean(function () {});   // true
```

**Common bug:** `if (items)` is true even for an empty array. Check `items.length` instead.

---

## 19. Why are `[] == false` and `[] == ![]` both `true`?

**Short answer:** `==` converts types in a chain of steps, and an empty array ends up as `0`.

**`[] == false`:**
1. `false` becomes the number `0`.
2. The array `[]` becomes a primitive: `String([])` is `""`.
3. `""` becomes the number `0`.
4. `0 == 0` is `true`.

**`[] == ![]`:**
1. `[]` is truthy, so `![]` is `false`.
2. Now it is `[] == false`, which is `true`.

```js
console.log([] == false, [] == ![]);      // true true
console.log(![], Number([]), String([])); // false 0 ""
console.log([] + [], [1, 2] + [3]);       // "" "1,23"
```

The funny part: `[]` is **truthy** (`if ([])` runs), yet `[] == false` is also true. This is why we use `===`.

---

## 20. What is the difference between `Object.is()` and `===`?

**Short answer:** They are almost the same. `Object.is` differs in two cases: `NaN` and `-0`.

```js
console.log(Object.is(NaN, NaN), NaN === NaN);   // true false
console.log(Object.is(0, -0), 0 === -0);         // false true
console.log(Object.is(5, 5));                    // true
```

`Object.is` treats `NaN` as equal to itself and treats `0` and `-0` as different. Playwright's `expect(x).toBe(y)` uses `Object.is`.

---

## 21. Why is `null >= 0` true, but `null > 0` and `null == 0` are false?

**Short answer:** The relational operators (`>`, `>=`, `<`, `<=`) convert `null` to `0`. But `==` has a special rule: `null` is loosely equal only to `undefined` (and itself), never to `0`.

```js
console.log(null >= 0);        // true    (null becomes 0, 0 >= 0)
console.log(null > 0);         // false   (0 > 0)
console.log(null == 0);        // false   (special rule for ==)
console.log(undefined == 0);   // false
console.log(undefined >= 0);   // false   (undefined becomes NaN, any compare with NaN is false)
console.log(null == undefined);// true
```

It looks inconsistent, but it follows two different rules. Another reason to be careful with `==`.

---

# Part 4: Operators

## 22. What is the difference between `||`, `&&` and `??`?

**Short answer:** `||` returns the first **truthy** value. `&&` returns the first **falsy** value (or the last value if all are truthy). `??` returns the right side **only when the left side is `null` or `undefined`**.

```js
console.log(0 || "d", 0 ?? "d");           // d 0
console.log("" || "d", "" ?? "d");         // d   (empty string kept by ??)
console.log(null ?? "d", undefined ?? "d");// d d
console.log(false ?? "d");                 // false
console.log("a" && "b", 0 && "b");         // b 0
console.log("a" || "b", null || undefined);// a undefined
```

**Real example: default values from a config**

```js
const cfg = { retries: 0, name: "", flag: false };

console.log(cfg.retries || 3);   // 3   (wrong: 0 retries was a valid choice)
console.log(cfg.retries ?? 3);   // 0   (correct)
console.log(cfg.name || "none"); // "none"
console.log(cfg.name ?? "none"); // ""  (kept)
```

**Rule:** use `??` for defaults when `0`, `""` or `false` are valid values. Mixing `??` with `||` or `&&` in one expression without brackets is a SyntaxError.

---

## 23. What is optional chaining (`?.`)?

**Short answer:** It stops and returns `undefined` if the value before `?.` is `null` or `undefined`, instead of throwing a TypeError.

```js
const user = null;
user.name;      // TypeError: Cannot read properties of null
user?.name;     // undefined

const obj = { greet() { return "hi"; }, list: [1, 2], profile: { city: "Delhi" } };
console.log(obj.missing?.name);    // undefined
console.log(obj.greet?.());        // "hi"        (call a method only if it exists)
console.log(obj.nope?.());         // undefined
console.log(obj.list?.[0]);        // 1           (works with arrays)
console.log(null?.[0]);            // undefined
console.log(obj.profile?.city);    // "Delhi"
```

Very useful for API responses, where some fields may be missing. It only protects against `null` and `undefined`, not other errors.

---

## 24. What is the difference between `i++` and `++i`?

**Short answer:** `i++` (post-increment) returns the **old** value and then increments. `++i` (pre-increment) increments first and returns the **new** value.

```js
let i = 5;
const r1 = i++;
console.log(r1, i);   // 5 6

const r2 = ++i;
console.log(r2, i);   // 7 7
```

Used alone (`i++;`), both give the same result.

---

## 25. What are the logical assignment operators `??=`, `||=` and `&&=`?

**Short answer:** They assign a value only under a condition.

- `a ??= b`: assign if `a` is `null` or `undefined`.
- `a ||= b`: assign if `a` is falsy.
- `a &&= b`: assign if `a` is truthy.

```js
let a1 = null, a2 = 0, a3 = 1;
a1 ??= "d";    // a1 was null, so it becomes "d"
a2 ||= 5;      // a2 was falsy, so it becomes 5
a3 &&= 7;      // a3 was truthy, so it becomes 7
console.log(a1, a2, a3);   // d 5 7
```

Handy for setting defaults: `options.timeout ??= 5000;`

---

## 26. Explain operator precedence. Why is `1 < 2 < 3` true but `3 > 2 > 1` false?

**Short answer:** Operators with higher precedence run first. Most operators go left to right, but `**` goes right to left. Comparison chains are evaluated one step at a time and `true` becomes `1`.

```js
console.log(2 + 3 * 4);       // 14
console.log((2 + 3) * 4);     // 20
console.log(10 - 2 - 3);      // 5    (left to right: (10-2)-3)
console.log(2 ** 3 ** 2);     // 512  (right to left: 2 ** (3**2) = 2 ** 9)
console.log((-2) ** 2);       // 4
```

`-2 ** 2` (without brackets) is a SyntaxError. JavaScript forces you to write brackets.

```js
console.log(1 < 2 < 3);   // true   (1<2 is true, then true<3 means 1<3, true)
console.log(3 > 2 > 1);   // false  (3>2 is true, then true>1 means 1>1, false)
```

**Tip:** when in doubt, use brackets. They also make the code easier to read.

---

## 27. What does `!!` do?

**Short answer:** `!!value` converts any value to a real boolean. The first `!` converts to boolean and flips it, and the second `!` flips it back. It does the same as `Boolean(value)`.

```js
console.log(!!"text", !!"", !!0, !![], !!{}, !!null, !!NaN);
// true false false true true false false
```

---

# Part 5: Strings

## 28. What are template literals? Why are they better than `+`?

**Short answer:** Template literals use backticks (`` ` ``). They let you put expressions inside `${ }` and write multi-line strings without `\n`.

```js
const user = "QA", n = 3;

"Hello " + user + ", you have " + n + " tests";   // old way
`Hello ${user}, you have ${n} tests`;             // template literal (same result)

console.log(`${1 + 1} ${n > 2 ? "many" : "few"}`);       // 2 many
console.log(`${[1, 2, 3]} ${{}} ${null} ${undefined}`);  // 1,2,3 [object Object] null undefined
```

Anything inside `${ }` is converted to a string. Multi-line:

```js
const multi = `Line A
Line B`;
```

Playwright uses template literals all the time for dynamic selectors and URLs, like `` `//button[text()="${name}"]` ``.

---

## 29. Are strings mutable or immutable?

**Short answer:** Immutable. You cannot change a string in place. Every string method returns a **new** string and leaves the original untouched.

```js
const orig = "abc";
const up = orig.toUpperCase();
console.log(orig, up);   // abc ABC

let s = "hi";
s.toUpperCase();         // result thrown away
console.log(s);          // "hi"
s = s.toUpperCase();     // save the new string
console.log(s);          // "HI"

s[0] = "J";              // TypeError in strict mode (silently ignored otherwise)
```

---

## 30. What is the difference between `slice` and `substring`?

**Short answer:** `slice` supports negative indexes and returns an empty string if start is after end. `substring` treats negative numbers as `0` and swaps the arguments if start is bigger than end. Use `slice`.

```js
const s = "Hello, Playwright!";

console.log(s.slice(-11, -1));              // "Playwright"   (negative = from the end)
console.log(JSON.stringify(s.substring(-11, -1)));  // ""     (both became 0)

console.log(JSON.stringify(s.slice(7, 3)));         // ""     (start after end)
console.log(JSON.stringify(s.substring(7, 3)));     // "lo, " (swapped to 3, 7)
```

`substr` also exists, but it is deprecated. Do not use it.

---

## 31. What is the difference between `replace` and `replaceAll`?

**Short answer:** With a string pattern, `replace` changes only the **first** match and `replaceAll` changes **all** matches.

```js
console.log("a.b.c".replace(".", "-"));                // "a-b.c"
console.log("a.b.c".replaceAll(".", "-"));             // "a-b-c"
console.log("a.b.c".replace(/\./g, "-"));              // "a-b-c"  (regex with g flag)
console.log("a.b.c".split(".").join("-"));             // "a-b-c"  (older trick)
```

A string pattern is **literal**. The `.` above is a real dot, not "any character". If you pass a regex to `replaceAll`, it must have the `g` flag, or you get a `TypeError`.

**Tricky detail:** the replacement text has special patterns: `$&` inserts the matched text and `$$` inserts a real `$`.

```js
console.log("x".replace("x", "$&$&"));        // "xx"
console.log("price".replace("price", "$$5")); // "$5"
```

---

## 32. How do you search inside a string? What is the difference between `indexOf`, `includes` and `at`?

**Short answer:** `indexOf` returns the **position** (or `-1`). `includes` returns `true` or `false`. `at(-1)` gets a character from the end. All searches are **case-sensitive**.

```js
const s = "Hello, Playwright!";

console.log(s.indexOf("Play") !== -1, s.includes("Play"));   // true true
console.log(s.indexOf("play"), s.includes("play"));          // -1 false  (case matters)
console.log(s.toLowerCase().includes("play"));               // true      (case-insensitive trick)
console.log(s.at(-1), s[s.length - 1]);                      // ! !
```

Also useful: `startsWith`, `endsWith`, `lastIndexOf`.

**Tip:** `includes` is cleaner when you only need yes or no. A common bug is writing `if (s.indexOf("a"))`, which is false when the match is at position `0`.

---

## 33. How do you compare strings? Why is `"10" < "9"` true?

**Short answer:** Strings are compared **character by character using Unicode values**, not by meaning. So `"10"` is less than `"9"` because `"1"` comes before `"9"`. Uppercase letters come before lowercase letters.

```js
console.log("10" < "9");                        // true   (string compare)
console.log(Number("10") < Number("9"));        // false  (number compare)
console.log("a" < "B");                         // false  ("a" = 97, "B" = 66)

console.log("a".toLowerCase() === "A".toLowerCase());   // true  (case-insensitive equality)
console.log("a".localeCompare("B"));            // -1     (dictionary order, ignores case rules)

console.log(["b", "a", "C"].sort());            // [ 'C', 'a', 'b' ]   (default: Unicode order)
console.log(["b", "a", "C"].sort((x, y) => x.localeCompare(y)));   // [ 'a', 'b', 'C' ]
```

Use `localeCompare` when you want normal dictionary sorting.

---

## 34. How do you check if a string is empty or only spaces?

**Short answer:** Use `trim()` first, then check the length or compare with `""`.

```js
console.log("   ".trim() === "");   // true   (only spaces)
console.log(!"   ");                // false  ("   " is truthy, so ! does not catch it)
console.log(Boolean("   "));        // true
console.log("".length, " a ".trim().length);   // 0 1
```

**Common bug:** `if (!text)` catches `""` but **not** `"   "`. In test automation, this matters when you read text from a web page, because it often has extra spaces.

---

# Part 6: Numbers and Math

## 35. What is the difference between `Math.round`, `floor`, `ceil` and `trunc`? What happens with negative numbers?

**Short answer:** `floor` goes down, `ceil` goes up, `trunc` cuts the decimal part, and `round` goes to the nearest integer (and `.5` goes up toward positive infinity).

| Input | `round` | `floor` | `ceil` | `trunc` |
|---|---|---|---|---|
| `2.5` | `3` | `2` | `3` | `2` |
| `-2.5` | `-2` | `-3` | `-2` | `-2` |
| `2.4` | `2` | `2` | `3` | `2` |
| `2.6` | `3` | `2` | `3` | `2` |
| `-2.4` | `-2` | `-3` | `-2` | `-2` |

```js
const nums = [2.5, -2.5, 2.4, 2.6, -2.4];
console.log(nums.map(Math.round));   // [ 3, -2, 2, 3, -2 ]
console.log(nums.map(Math.floor));   // [ 2, -3, 2, 2, -3 ]
console.log(nums.map(Math.ceil));    // [ 3, -2, 3, 3, -2 ]
console.log(nums.map(Math.trunc));   // [ 2, -2, 2, 2, -2 ]
```

Note `Math.round(-2.5)` is `-2`, not `-3`. For negative numbers, `floor` and `trunc` give different results.

---

## 36. What does `toFixed` return? Why is `(1.005).toFixed(2)` equal to `"1.00"`?

**Short answer:** `toFixed(n)` returns a **string**, not a number. The surprise comes from floating point: `1.005` is stored as a number slightly smaller than `1.005`, so it rounds down.

```js
console.log((1.005).toFixed(2));            // "1.00"   (surprise)
console.log((2.5).toFixed(0), (1.5).toFixed(0));   // "3" "2"
console.log(typeof (3.14159).toFixed(2));   // "string"
console.log(+(0.1 + 0.2).toFixed(2));       // 0.3     (+ turns it back into a number)
console.log(Number((3.14159).toFixed(2)));  // 3.14
console.log((1234.5678).toFixed(1));        // "1234.6"
```

**Tip:** if you need a number back, wrap it in `Number()` or put `+` in front. For exact money maths, work with whole numbers.

---

## 37. How do you do integer division and remainder in JavaScript?

**Short answer:** `/` always gives a decimal result, unlike Java's `int / int`. For integer division use `Math.trunc` (or `Math.floor` for positive numbers). `%` gives the remainder and takes the **sign of the left number**.

```js
console.log(7 / 2);               // 3.5
console.log(Math.trunc(7 / 2));   // 3
console.log(Math.floor(7 / 2));   // 3
console.log(7 % 2);               // 1

console.log(-7 % 3);              // -1     (sign follows the left side)
console.log(((-7 % 3) + 3) % 3);  // 2      (true modulo, always positive)
console.log(Math.floor(-7 / 2));  // -4
console.log(Math.trunc(-7 / 2));  // -3
```

---

## 38. How do you get a random whole number between `min` and `max`?

**Short answer:** `Math.random()` gives a number from 0 (included) to 1 (not included). Scale it, floor it, and shift it.

```js
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

Checked by running it 5000 times with `min = 5` and `max = 8`: the values seen were exactly `[ 5, 6, 7, 8 ]`. Both ends are included.

In tests, random data is common (unique usernames, emails). But for **debugging**, random values make failures hard to repeat, so log the generated value.

---

# Part 7: Output prediction puzzles

**Rules:** write your guess on paper first. Then check. For each answer, a one-line reason is given.

| # | Code | Output | Why |
|---|---|---|---|
| 1 | `typeof typeof 1` | `"string"` | `typeof 1` is `"number"` (a string), and `typeof` of a string is `"string"`. |
| 2 | `1 + "2" + 3` and `1 + 2 + "3"` | `"123"` and `"33"` | Left to right. Once a string appears, everything after joins. |
| 3 | `[] + []`, `[] + {}`, `({}) + []` | `""`, `"[object Object]"`, `"[object Object]"` | Both sides become strings: `[]` is `""`, `{}` is `"[object Object]"`. |
| 4 | `0.1 * 3` | `0.30000000000000004` | Floating point error. |
| 5 | `"b" + "a" + +"a" + "a"` | `"baNaNa"` | `+"a"` is `NaN`, which joins as text. |
| 6 | `null ?? undefined ?? 0 ?? 5` | `0` | `??` skips `null` and `undefined`, and stops at `0`. |
| 7 | `NaN == NaN`, `[NaN].includes(NaN)`, `[NaN].indexOf(NaN)` | `false`, `true`, `-1` | `includes` can find `NaN`, but `indexOf` uses `===`. |
| 8 | `let a = 1; a += a++ + ++a; console.log(a)` | `5` | Left `a` is read first (1). Then `a++` gives 1, `++a` gives 3, sum is 4, and 1 + 4 = 5. |
| 9 | `typeof null, typeof undefined, typeof NaN, typeof [], typeof function(){}` | `object undefined number object function` | Famous `typeof` results. |
| 10 | `"3" > "12"`, `3 > "12"`, `"3" > 12` | `true`, `false`, `false` | Two strings compare as text (`"3"` > `"1"`). If one side is a number, both become numbers. |
| 11 | `parseInt("08")`, `parseInt("0x1F")`, `parseInt(null)`, `parseInt("Infinity")`, `parseInt("  7 apples")` | `8`, `31`, `NaN`, `NaN`, `7` | `parseInt` reads digits from the left, understands `0x`, and `"null"` / `"Infinity"` start with letters. |
| 12 | `!!"false", !!0, !!NaN, !![]` | `true`, `false`, `false`, `true` | Non-empty string and empty array are truthy. |
| 13 | `Number.MAX_SAFE_INTEGER + 2` | `9007199254740992` | Above the safe limit, the result is wrong. |
| 14 | `1 / 0`, `-1 / 0`, `0 / 0` | `Infinity`, `-Infinity`, `NaN` | JavaScript does not throw on division by zero. |
| 15 | `var vx = 1; { var vx = 2; } console.log(vx)` | `2` | `var` ignores block scope, so it is the same variable. |
| 16 | `[10, 9, 1].sort()` | `[ 1, 10, 9 ]` | Default `sort` compares items as **strings**. Fix: `.sort((a, b) => a - b)`. |
| 17 | `"abc" < "abd"`, `"abc" < "ab"`, `"Z" < "a"`, `"" < "a"` | `true`, `false`, `true`, `true` | Character-by-character Unicode compare. Shorter prefix is smaller, and uppercase comes before lowercase. |
| 18 | `[1,2,3] + ""`, `String({})`, `String(Symbol("s"))`, `` `${[]}` `` | `"1,2,3"`, `"[object Object]"`, `"Symbol(s)"`, `""` | Arrays join with commas, empty array is empty text. (A Symbol inside `${ }` throws a TypeError.) |
| 19 | `5 / 2 \| 0`, `~~(-5 / 2)`, `7 >> 1` | `2`, `-2`, `3` | Bitwise operators cut the decimal part (like `Math.trunc`). `7 >> 1` halves. |
| 20 | `isNaN("abc")`, `isNaN("")`, `isNaN(undefined)`, `isNaN(null)`, `Number.isNaN("abc")` | `true`, `false`, `true`, `false`, `false` | Global `isNaN` converts first: `Number("")` is 0 and `Number(null)` is 0. |

---

## Final checklist

Before moving to Day 3, you should be able to explain these **without looking**:

- [ ] `let` vs `const` vs `var`, hoisting and the TDZ
- [ ] Why a `const` object can still change
- [ ] 7 primitive types, primitive vs reference
- [ ] `null` vs `undefined`, `typeof null`, `NaN`
- [ ] `==` vs `===` and why `[] == false` is true
- [ ] `||` vs `??`, and optional chaining
- [ ] The 8 falsy values
- [ ] Why `0.1 + 0.2` is not `0.3`
- [ ] `parseInt` vs `Number`
- [ ] `slice` vs `substring`, `replace` vs `replaceAll`
- [ ] Strings are immutable
- [ ] `round`, `floor`, `ceil`, `trunc` with negative numbers

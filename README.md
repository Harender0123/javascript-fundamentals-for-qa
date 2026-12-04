# JavaScript Fundamentals for QA

A day-wise JavaScript learning path for QA automation engineers moving to Playwright and TypeScript. Every day has a heavily commented lesson file, a verified expected output, practice tasks and interview questions with answers.

![JavaScript](https://img.shields.io/badge/JavaScript-ES2025-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-26%20LTS-339933?logo=nodedotjs&logoColor=white)
![Progress](https://img.shields.io/badge/Progress-2%20of%207%20days-2ea44f)
![Playwright](https://img.shields.io/badge/Next-Playwright%20%2B%20TypeScript-2ea44f?logo=playwright&logoColor=white)

**Progress:** 🟩🟩⬜⬜⬜⬜⬜ &nbsp; 2 of 7 days complete

> [!TIP]
> **How to study each day:** read the lesson file top to bottom, guess the output of every `console.log` before running it, then compare with the expected output file. Wrong guesses are where the real learning happens.

## How to use this repo

```bash
# 1. Clone
git clone https://github.com/Harender0123/javascript-fundamentals-for-qa.git
cd javascript-fundamentals-for-qa

# 2. Run a lesson
node day01.js

# 3. Check your output against the expected output (Windows)
node day01.js > my-output.txt 2>&1
fc my-output.txt day01-expected-output.txt
```

Requires Node.js 26 LTS.

## Roadmap

| Day | Topics | Status |
|---|---|---|
| 01 | Output, variables, data types, type conversion, operators, `==` vs `===`, truthy/falsy, strings | ![Done](https://img.shields.io/badge/Done-2ea44f) |
| 02 | Conditions, loops, functions, arrow functions, closures, scope, hoisting | ![Done](https://img.shields.io/badge/Done-2ea44f) |
| 03 | Arrays and array methods, objects, destructuring, spread/rest, JSON | ![Planned](https://img.shields.io/badge/Planned-lightgrey) |
| 04 | Callbacks, promises, `async/await`, event loop | ![Planned](https://img.shields.io/badge/Planned-lightgrey) |
| 05 | Classes, `this`, modules, error handling, Date, regex | ![Planned](https://img.shields.io/badge/Planned-lightgrey) |
| 06 | Revision and tricky interview questions | ![Planned](https://img.shields.io/badge/Planned-lightgrey) |
| 07 | Mini project: test data utilities | ![Planned](https://img.shields.io/badge/Planned-lightgrey) |

## What each day covers

### Day 01: Basics
- `console.log`, comments, escape characters, strict mode
- `const`, `let`, `var`, scope, shadowing, hoisting preview
- Template literals
- 7 primitive types, `typeof`, primitive vs reference
- Numbers, `NaN`, floating point, `Math`
- Type conversion (explicit and implicit)
- Operators: `==` vs `===`, `&&`, `||`, `??`, `?.`
- Truthy and falsy values (all 8)
- 25+ string methods
- Tricky interview snippets

### Day 02: Control flow and functions
- `if/else`, ternary, `switch` (fall-through, strict equality)
- `for`, `while`, `do...while`, `break`, `continue`, labeled break
- `for...of` vs `for...in`
- Function declaration, expression and arrow functions
- Default and rest parameters, callbacks, higher-order functions, IIFE
- Recursion and pure functions
- Lexical scope and closures
- Hoisting in detail (`var`, TDZ, functions)
- Tricky snippets: `function.length`, ASI trap, `var` vs `let` in loops

## Files

| File | Purpose |
|---|---|
| `day01.js` | Day 1 lesson |
| `day01-expected-output.txt` | Expected output for Day 1 |
| `day02.js` | Day 2 lesson |
| `day02-expected-output.txt` | Expected output for Day 2 |
| `day02-interview-qa.md` | 15 interview questions with answers in simple English |

## Related

- [playwright-ts-01-foundations](https://github.com/Harender0123/playwright-ts-01-foundations): Playwright + TypeScript project with a CI pipeline

## Author

**Harender**, Senior QA Engineer with 9+ years of experience in test automation. I am learning JavaScript and TypeScript in public to move my automation skills to Playwright.

GitHub: [@Harender0123](https://github.com/Harender0123)
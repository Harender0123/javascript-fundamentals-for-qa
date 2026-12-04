"use strict";
// =====================================================================
// DAY 2: Conditions, Loops, Functions, Scope, Closures, Hoisting
//
// Is file mein cover hota hai:
//  1. Conditions: if / else if / else, ternary, switch
//  2. Loops: for, while, do...while, break, continue, for...of, for...in
//  3. Functions: declaration, expression, arrow, default/rest params, callbacks
//  4. Scope aur Closures
//  5. Hoisting in detail
//  6. Tricky interview snippets
//
// Run karne ke liye: node day02.js
// Padhne ka tareeka: har console.log ka output pehle SOCHO, phir run karke match karo.
// =====================================================================


// ---------------------------------------------------------------------
// 1. CONDITIONS
// ---------------------------------------------------------------------
// ---- if / else if / else ----
const marks = 72;
if (marks >= 90) {
  console.log("Grade A+");
} else if (marks >= 75) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B"); // 72 yahan aayega
} else {
  console.log("Grade C");
}
// Hamesha { } braces lagao, chahe ek hi line ho. Bina braces ke bugs aate hain.

// Condition mein koi bhi value chal jati hai (truthy/falsy rule, Day 1 se)
const username = "";
if (username) {
  console.log("Username hai");
} else {
  console.log("Username khaali hai"); // "" falsy hota hai
}
if ([]) {
  console.log("Empty array bhi truthy hai");
}

// Multiple conditions
const age = 25;
const hasId = true;
if (age >= 18 && hasId) {
  console.log("Entry allowed");
}
const isWeekend = false;
if (!isWeekend) {
  console.log("Aaj working day hai");
}

// ---- Ternary (chhota if-else, expression hota hai, value return karta hai) ----
const score = 85;
const grade = score >= 90 ? "A" : score >= 75 ? "B" : "C"; // chain bhi kar sakte ho
console.log("grade:", grade);

// Short-circuit se bhi condition ka kaam ho jata hai
const isPassed = true;
isPassed && console.log("Test passed (&& se print hua)");

// ---- switch ----
const browser = "firefox";
switch (browser) {
  case "chromium":
    console.log("Chrome engine");
    break;
  case "firefox":
    console.log("Firefox engine");
    break;
  case "webkit":
    console.log("Safari engine");
    break;
  default:
    console.log("Unknown browser");
}

// Multiple cases ek hi kaam ke liye
const day = "sat";
switch (day) {
  case "sat":
  case "sun":
    console.log("Weekend");
    break;
  default:
    console.log("Weekday");
}

// break bhool gaye toh "fall-through" hota hai (agla case bhi chal jata hai)
switch (1) {
  case 1:
    console.log("one");
  case 2:
    console.log("two (break nahi tha, isliye ye bhi chala)");
    break;
  case 3:
    console.log("three");
}

// switch === use karta hai (type bhi match hona chahiye)
switch ("5") {
  case 5:
    console.log("number match");
    break;
  default:
    console.log("no match: switch strict equality (===) use karta hai");
}


// ---------------------------------------------------------------------
// 2. LOOPS
// ---------------------------------------------------------------------
// ---- for: jab pata ho kitni baar chalana hai ----
for (let i = 1; i <= 3; i++) {
  console.log("for:", i);
}
// for (init; condition; update): init ek baar, phir condition check, body, update, repeat

// ---- while: jab tak condition true hai ----
let w = 1;
while (w <= 3) {
  console.log("while:", w);
  w++; // update bhoolna mat, warna infinite loop ban jayega
}

// ---- do...while: body kam se kam ek baar zaroor chalti hai ----
let d = 10;
do {
  console.log("do-while ek baar chala, d =", d);
  d++;
} while (d < 10); // condition false hai, phir bhi body ek baar chal chuki

// ---- break aur continue ----
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // continue: is round ko skip karo, agle round pe jao
  if (i > 7) break; // break: loop yahin khatam
  console.log("odd:", i);
}

// Sum nikalna (loop ka sabse common pattern)
let sum = 0;
for (let i = 1; i <= 5; i++) {
  sum += i;
}
console.log("sum 1..5:", sum);

// Nested loops (pattern banana)
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "*";
  }
  console.log(line);
}

// Labeled break: bahar wale loop ko todna
outer: for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    if (i * j === 4) {
      console.log("found at", i, j);
      break outer;
    }
  }
}

// ---- Array ka chhota intro (poora detail Day 3 mein) ----
const browsers = ["chromium", "firefox", "webkit"];
console.log(browsers.length, browsers[0], browsers[browsers.length - 1]); // 3 chromium webkit
browsers.push("edge"); // end mein add karta hai
console.log(browsers);

// ---- for...of: values pe loop (arrays, strings ke liye best) ----
for (const b of browsers) {
  console.log("for...of:", b);
}
for (const ch of "QA") {
  console.log("char:", ch);
}
// index bhi chahiye toh entries() use karo
for (const [index, b] of browsers.entries()) {
  console.log(index, b);
}

// ---- for...in: object ki KEYS pe loop ----
const test = { name: "Login", status: "passed", time: 120 };
for (const key in test) {
  console.log(key, "=>", test[key]);
}
// Array pe for...in mat use karo: ye index ko STRING deta hai
for (const idx in ["a", "b"]) {
  console.log("for...in index type:", typeof idx);
}
// Object ke liye modern tareeka
console.log(Object.keys(test), Object.values(test));
for (const [k, v] of Object.entries(test)) {
  console.log(k, v);
}


// ---------------------------------------------------------------------
// 3. FUNCTIONS
// ---------------------------------------------------------------------
// ---- Function declaration ----
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));

// Declaration pehle call ho sakti hai (poori hoist hoti hai)
console.log(multiply(3, 4));
function multiply(a, b) {
  return a * b;
}

// ---- Function expression (function ko variable mein rakhna) ----
const subtract = function (a, b) {
  return a - b;
};
console.log(subtract(10, 4));

// ---- Arrow function (modern, chhota syntax) ----
const square = (n) => n * n; // ek expression ho toh return aur { } ki zaroorat nahi
const greet = (name) => `Hello, ${name}!`;
const sayHi = () => "Hi"; // koi parameter nahi toh khaali ()
const total = (a, b) => {
  // { } lagaoge toh return khud likhna padega
  const result = a + b;
  return result;
};
const makeUser = (name) => ({ name, active: true }); // object return karna ho toh ( ) lagao
console.log(square(5), greet("QA"), sayHi(), total(2, 3), makeUser("Raj"));

// ---- Parameters vs Arguments ----
// Parameter: function banate waqt naam (a, b). Argument: call karte waqt di gayi value.
function show(a, b) {
  console.log(a, b);
}
show(1); // 1 undefined (kam diye toh baaki undefined)
show(1, 2, 3); // 1 2 (extra ignore ho jate hain, error nahi aata)

// ---- Default parameters ----
function login(user, role = "guest") {
  return `${user} logged in as ${role}`;
}
console.log(login("harender"));
console.log(login("admin", "manager"));
console.log(login("x", null)); // default sirf undefined pe lagta hai, null pe nahi

// ---- Rest parameters (...): bachi hui saari values ek array mein ----
function sumAll(...numbers) {
  let t = 0;
  for (const n of numbers) {
    t += n;
  }
  return t;
}
console.log(sumAll(1, 2, 3, 4)); // 10

// Purane tareeke mein "arguments" object hota tha (arrow functions mein nahi hota)
function legacy() {
  return arguments.length;
}
console.log(legacy(1, 2, 3)); // 3

// ---- return ----
function noReturn() {}
console.log(noReturn()); // undefined (return nahi likha toh undefined milta hai)

function minMax(arr) {
  return { min: Math.min(...arr), max: Math.max(...arr) }; // ...arr = array ko kholna (Day 3)
}
const { min, max } = minMax([4, 9, 2]); // object se values nikalna (destructuring, Day 3)
console.log(min, max);

// ---- Functions "values" hain: variable mein, argument mein, return mein ----
function runTwice(fn) {
  fn();
  fn();
}
runTwice(() => console.log("callback chala")); // callback = function jo dusre function ko di jaye

function applyOp(a, b, op) {
  return op(a, b); // applyOp ek "higher-order function" hai (function leta hai)
}
console.log(applyOp(6, 3, (x, y) => x / y)); // 2
console.log(applyOp(6, 3, (x, y) => x + y)); // 9

// ---- IIFE (Immediately Invoked Function Expression) ----
(function () {
  console.log("IIFE: define hote hi chal gaya");
})();

// ---- Recursion (function khud ko call kare) ----
function factorial(n) {
  if (n <= 1) return 1; // base case (ye na ho toh infinite recursion)
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120

// Stack overflow: base case ke bina recursion
function infinite() {
  return infinite();
}
try {
  infinite();
} catch (e) {
  console.log("Error:", e.name); // RangeError (try/catch ka detail Day 5 mein)
}

// ---- Pure vs impure function ----
const pureAdd = (a, b) => a + b; // same input = same output, bahar kuch change nahi
let globalCount = 0;
function impureIncrement() {
  globalCount++; // bahar ki value badal di (side effect)
}
impureIncrement();
console.log(pureAdd(1, 2), globalCount);


// ---------------------------------------------------------------------
// 4. SCOPE AUR CLOSURES
// ---------------------------------------------------------------------
// Scope = variable kahan tak dikhta hai: global, function, block
const globalVar = "global";
function outerFn() {
  const outerVar = "outer";
  function innerFn() {
    // inner function bahar wale variables dekh sakta hai (lexical scope)
    console.log(globalVar, outerVar);
  }
  innerFn();
  // innerFn ke variables outerFn mein nahi dikhte (andar se bahar nahi, bahar se andar haan)
}
outerFn();

// Closure: function apne banne ki jagah ke variables ko "yaad" rakhta hai,
// chahe bahar wala function khatam ho chuka ho.
function makeCounter() {
  let count = 0; // private variable, bahar se seedha access nahi
  return () => {
    count++;
    return count;
  };
}
const c1 = makeCounter();
const c2 = makeCounter(); // alag counter, alag count
console.log(c1(), c1(), c1(), c2()); // 1 2 3 1


// ---------------------------------------------------------------------
// 5. HOISTING IN DETAIL
// ---------------------------------------------------------------------
// 1) function declaration: poori hoist hoti hai (pehle call kar sakte ho)  [upar dekha]
// 2) var: declaration hoist hoti hai, value undefined
// 3) let/const: hoist hote hain par TDZ (Temporal Dead Zone) mein rehte hain
try {
  console.log(letVar);
} catch (e) {
  console.log("TDZ:", e.message);
}
let letVar = 1;

// 4) function expression var mein: variable hoist hota hai, function nahi
try {
  early();
} catch (e) {
  console.log("Error:", e.message);
}
var early = function () {};


// ---------------------------------------------------------------------
// 6. TRICKY INTERVIEW SNIPPETS (pehle output guess karo!)
// ---------------------------------------------------------------------
// function.length = kitne parameters (default aur rest se pehle tak ginta hai)
console.log(add.length, login.length, sumAll.length); // 2 1 0

// return ke baad new line: JS khud semicolon laga deta hai (ASI trap)
function asiTrap() {
  return
  5;
}
console.log(asiTrap()); // undefined (5 kabhi return nahi hota)

console.log(typeof add, typeof (() => {})); // function function

// Arrow function ko new ke saath use nahi kar sakte
const Arrow = () => {};
try {
  new Arrow();
} catch (e) {
  console.log("Error:", e.message);
}

// Classic: loop + setTimeout (setTimeout ka detail Day 4 mein)
// Abhi bas itna jaano: setTimeout ka code baaki saare code ke BAAD chalta hai.
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var i:", i), 0); // teeno 3 print karenge (ek hi i hai)
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let j:", j), 0); // 0 1 2 (har round ka apna j hai)
}


// ---------------------------------------------------------------------
// RECAP: Day 2 mein kya seekha
// ---------------------------------------------------------------------
// [x] if / else if / else, ternary, switch (fall-through, ===)
// [x] for, while, do...while, break, continue, labeled break
// [x] for...of (values) vs for...in (keys)
// [x] Function declaration, expression, arrow, default, rest, callback, IIFE
// [x] Recursion, pure functions
// [x] Scope, lexical scope, closure
// [x] Hoisting: var, let/const (TDZ), functions
// [x] Tricky: function.length, ASI trap, var vs let in loops
console.log("Day 2 complete! (setTimeout wale logs iske baad aate hain)");

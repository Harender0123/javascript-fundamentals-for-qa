"use strict";
// =====================================================================
// DAY 1 (COMPLETE EDITION): JavaScript Basics
//
// Is file mein cover hota hai:
//  1. Output, comments, escape characters, strict mode
//  2. Variables: const / let / var, scope, hoisting preview
//  3. Template literals
//  4. Data types, typeof, primitive vs reference
//  5. Numbers aur Math
//  6. Type conversion (explicit + implicit)
//  7. Operators (arithmetic, assignment, comparison, logical, ?., ??)
//  8. Truthy / Falsy
//  9. Strings in depth
// 10. Tricky interview snippets
//
// Run karne ke liye: node day01.js
// Padhne ka tareeka: har console.log ka output pehle SOCHO, phir run karke match karo.
// =====================================================================

// "use strict" (sabse upar likha hai) JavaScript ko strict mode mein chalata hai.
// Isse galtiyan chup nahi rehti, error aa jata hai (jaise bina declare kiye variable banana).
// Modern code (modules, classes, TypeScript) mein strict mode by default hota hai.


// ---------------------------------------------------------------------
// 1. OUTPUT, COMMENTS, ESCAPE CHARACTERS
// ---------------------------------------------------------------------
// console.log() = Java ka System.out.println()
// Single-line comment '//' se banta hai, multi-line comment /* ... */ se.
console.log("Namaste, JavaScript!");
console.log("Multiple", "values", 123, true); // comma lagao, sab ek line mein aa jayega

console.info("console.info: console.log jaisa hi hai");
console.warn("console.warn: warning ke liye (stderr pe jata hai)");
console.error("console.error: error ke liye (stderr pe jata hai)");

// Format specifiers: %s = string, %d = number
console.log("Name: %s, Experience: %d years", "Harender", 9);

/* Ye multi-line comment hai.
   Isme jitni lines chahiye utni likh sakte ho. */

// Escape characters
console.log("Line1\nLine2"); // \n = nayi line
console.log("Col1\tCol2"); // \t = tab
console.log("He said \"Hi\""); // \" = double quote
console.log('It\'s fine'); // \' = single quote
console.log("C:\\Users\\hsoni"); // \\ = ek backslash

// Semicolon (;) likhna recommended hai. JS bina semicolon ke bhi chal jata hai
// (Automatic Semicolon Insertion), par kabhi-kabhi isse bugs aate hain.


// ---------------------------------------------------------------------
// 2. VARIABLES: const, let, var
// ---------------------------------------------------------------------
const name = "Harender"; // const: dobara assign nahi kar sakte (Java ke final jaisa)
let experience = 9; // let: value baad mein change kar sakte ho
experience = 10;
console.log(name, experience);

// name = "Kuch aur"; // is line ko uncomment karoge toh error aayega:
// TypeError: Assignment to constant variable.

// Ek line mein multiple variables
let a = 1, b = 2;
console.log(a, b);

// Naming rules:
// - camelCase use karo: testName, isLoggedIn (Java jaisa hi)
// - letter, _ ya $ se start kar sakte ho, number se nahi
// - space nahi de sakte, reserved words (if, class, const...) nahi use kar sakte
// - case-sensitive hai: name aur Name alag variables hain

// const ka important point (interview mein poochha jaata hai):
// const sirf "reference" lock karta hai, object ke andar ka data change ho sakta hai.
const person = { city: "Delhi" };
person.city = "Noida"; // ye allowed hai
console.log(person);
// person = { city: "Pune" }; // ye NAHI chalega (naya object assign kar rahe ho)

// Scope: var function-level hota hai, let/const block-level ({ } tak).
if (true) {
  let insideLet = "sirf block ke andar dikhega";
  var insideVar = "block ke bahar bhi dikhega";
}
console.log(insideVar); // chal jayega
// console.log(insideLet); // ReferenceError: insideLet is not defined

// Shadowing: block ke andar same naam ka naya variable
let x = 10;
{
  let x = 20;
  console.log("inner x:", x); // 20
}
console.log("outer x:", x); // 10

// Hoisting preview (poora detail Day 2 mein):
// var ki declaration upar chali jati hai, par value nahi. Isliye undefined aata hai.
console.log("hoisted var:", hoistedVar); // undefined (error nahi)
var hoistedVar = 5;
// let/const ke saath same try karoge toh ReferenceError aata hai
// (isko Temporal Dead Zone kehte hain).

// var mein same variable dobara declare kar sakte ho, let/const mein nahi:
var v = 1;
var v = 2; // allowed (par galti se bugs aate hain, isliye var avoid karo)
console.log("v:", v);
// let l = 1; let l = 2; // SyntaxError


// ---------------------------------------------------------------------
// 3. TEMPLATE LITERALS (backticks ` ` aur ${ })
// ---------------------------------------------------------------------
// Backtick key keyboard pe Esc ke neeche hoti hai (~ wali key)
console.log(`${name} ke paas ${experience} saal ka experience hai`);
console.log(`2 + 3 = ${2 + 3}`); // ${ } ke andar koi bhi expression chal jata hai
console.log(`Result: ${experience > 5 ? "Senior" : "Junior"}`);

// Multi-line string (normal quotes mein ye possible nahi)
const multi = `Line A
Line B`;
console.log(multi);


// ---------------------------------------------------------------------
// 4. DATA TYPES, typeof, PRIMITIVE vs REFERENCE
// ---------------------------------------------------------------------
// 7 primitive types: string, number, boolean, null, undefined, bigint, symbol
// Baaki sab "object" hota hai (array, function, date, regex sab object hain).
const text = "Playwright"; // string
const count = 6; // number
const price = 99.5; // number (int aur decimal ke liye ek hi type)
const isPassed = true; // boolean
const nothing = null; // null: jaanbujhkar khaali value
let notSet; // undefined: variable bana par value nahi di
const big = 123456789012345678901234567890n; // bigint (end mein n)
const sym = Symbol("id"); // symbol: unique value (rarely use hota hai)

console.log("typeof text:", typeof text);
console.log("typeof count:", typeof count);
console.log("typeof price:", typeof price);
console.log("typeof isPassed:", typeof isPassed);
console.log("typeof nothing:", typeof nothing); // object (JS ka famous bug)
console.log("typeof notSet:", typeof notSet);
console.log("typeof big:", typeof big);
console.log("typeof sym:", typeof sym);
console.log("typeof array:", typeof [1, 2, 3]); // object
console.log("Array.isArray:", Array.isArray([1, 2, 3])); // array check ka sahi tareeka
console.log("typeof function:", typeof function () {});
console.log("typeof undeclared:", typeof someUndeclaredVar); // undefined (typeof error nahi deta)

console.log(Symbol("id") === Symbol("id")); // false (har Symbol unique hota hai)

// Primitive immutable hote hain (value change nahi hoti, nayi value ban jati hai):
// let str = "hello"; str[0] = "J"; // strict mode mein TypeError

// PRIMITIVE vs REFERENCE (interview ka favorite topic)
// Primitive: value ki COPY banti hai
let p1 = 10;
let p2 = p1;
p2 = 20;
console.log("primitive:", p1, p2); // 10 20 (p1 pe asar nahi)

// Object/Array: REFERENCE (address) copy hota hai, data ek hi rehta hai
const o1 = { n: 1 };
const o2 = o1;
o2.n = 99;
console.log("reference:", o1.n); // 99 (o1 bhi badal gaya)

const arr1 = [1, 2];
const arr2 = arr1;
arr2.push(3);
console.log("array reference:", arr1); // [ 1, 2, 3 ]

// Objects ko === se compare karoge toh reference compare hota hai, content nahi
console.log({} === {}); // false
console.log([1] === [1]); // false
console.log(o1 === o2); // true (dono same object ko point karte hain)


// ---------------------------------------------------------------------
// 5. NUMBERS AUR Math
// ---------------------------------------------------------------------
console.log(7 / 2); // 3.5 (Java ke int division jaisa 3 nahi aata)
console.log(Math.floor(7 / 2)); // 3
console.log(10 / 0); // Infinity (error nahi aata)
console.log(-10 / 0); // -Infinity
console.log("abc" * 2); // NaN (Not a Number)
console.log(typeof NaN); // number (funny, par sach hai)
console.log(NaN === NaN); // false (NaN apne aap ke barabar bhi nahi)
console.log(Number.isNaN(NaN)); // true (NaN check ka sahi tareeka)

// Floating point issue (Java mein bhi hota hai)
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true (sahi tareeka compare ka)
console.log((0.1 + 0.2).toFixed(2)); // "0.30" (string return karta hai)
console.log(typeof (0.1 + 0.2).toFixed(2)); // string

// Number limits
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(9999999999999999); // 10000000000000000 (precision kho jati hai)
console.log(Number.isInteger(5), Number.isInteger(5.5));
console.log(1_000_000); // 1000000 (underscore sirf padhne ke liye)

// Math object
console.log(Math.abs(-5), Math.max(1, 5, 3), Math.min(1, 5, 3));
console.log(Math.pow(2, 10), Math.sqrt(16), Math.PI);
console.log(Math.round(2.5), Math.round(2.4), Math.round(-2.5)); // 3 2 -2
console.log(Math.ceil(2.1), Math.floor(2.9), Math.trunc(-2.9)); // 3 2 -2
const randomNum = Math.floor(Math.random() * 10) + 1; // 1 se 10 ke beech random
console.log("random 1-10 range mein hai:", randomNum >= 1 && randomNum <= 10);

// Number ko alag base mein convert karna
console.log((255).toString(16)); // ff
console.log((5).toString(2)); // 101
console.log(parseInt("ff", 16)); // 255
console.log(parseInt("101", 2)); // 5


// ---------------------------------------------------------------------
// 6. TYPE CONVERSION
// ---------------------------------------------------------------------
// ---- Explicit (hum khud karte hain) ----
console.log(Number("42")); // 42
console.log(Number("42abc")); // NaN (poori string valid honi chahiye)
console.log(parseInt("42px")); // 42 (jahan tak valid ho utna le leta hai)
console.log(parseInt("3.99")); // 3
console.log(parseFloat("3.14abc")); // 3.14
console.log(typeof String(123)); // string
console.log(typeof (123).toString()); // string

// Number() ke special cases
console.log(Number(""), Number("  12  "), Number(null), Number(undefined));
console.log(Number(true), Number(false), Number([]), Number([5]), Number({}));
// Output: 0 12 0 NaN   1 0 0 5 NaN

// String() ke special cases
console.log(String(null), String(undefined), String([1, 2]), String(true));

// Unary plus: string ko number banane ka shortcut
console.log(+"5", -"5", +true, +"", +"abc");

// ---- Implicit (JS khud karta hai, yahin confusion hoti hai) ----
console.log("5" + 3); // "53" (+ ke saath string ho toh concatenation)
console.log("5" - 3); // 2 (- ke saath string ko number bana leta hai)
console.log("5" * "2"); // 10
console.log(true + 1); // 2 (true = 1)
console.log(null + 1); // 1 (null = 0)
console.log(undefined + 1); // NaN
console.log("5" + null); // "5null"


// ---------------------------------------------------------------------
// 7. OPERATORS
// ---------------------------------------------------------------------
// ---- Arithmetic ----
console.log(10 + 3, 10 - 3, 10 * 3, 10 / 3);
console.log(10 % 3); // 1 (remainder)
console.log(2 ** 3); // 8 (power)
console.log(2 + 3 * 4, (2 + 3) * 4); // 14 20 (BODMAS jaisa)
console.log(2 ** 3 ** 2); // 512 (** right se left chalta hai: 2 ** 9)

// Increment / decrement
let i = 5;
console.log(i++); // 5 (pehle purani value, phir increment)
console.log(i); // 6
console.log(++i); // 7 (pehle increment, phir value)

// ---- Assignment ----
let n = 10;
n += 5; // 15
n -= 3; // 12
n *= 2; // 24
n /= 4; // 6
n %= 4; // 2
n **= 2; // 4
console.log("n:", n);

// Logical assignment (modern JS)
let a1 = null;
a1 ??= "default"; // a1 null/undefined ho toh hi assign hoga
let a2 = 0;
a2 ||= 5; // a2 falsy ho toh assign hoga
let a3 = 1;
a3 &&= 7; // a3 truthy ho toh assign hoga
console.log(a1, a2, a3);

// ---- Comparison: == vs === (INTERVIEW KA BADA QUESTION) ----
// ==  type convert karke compare karta hai (loose equality)
// === value aur type dono check karta hai (strict equality)
console.log(5 == "5"); // true
console.log(5 === "5"); // false
console.log(0 == false); // true
console.log(0 === false); // false
console.log(null == undefined); // true
console.log(null === undefined); // false
console.log(5 != "5"); // false
console.log(5 !== "5"); // true
// Rule: hamesha === aur !== use karo. == se bugs aate hain.

console.log(10 > 5, 10 < 5, 10 >= 10, 10 <= 9);

// String comparison (dictionary order nahi, Unicode value se hota hai)
console.log("apple" < "banana"); // true
console.log("a" < "B"); // false ('a' = 97, 'B' = 66)
console.log("10" < "9"); // true (string compare: '1' pehle aata hai '9' se)
console.log("10" < 9); // false (ek side number hai toh number compare hota hai)

// Object.is: === jaisa hi hai, bas NaN aur -0 ke case alag hain
console.log(Object.is(NaN, NaN), NaN === NaN); // true false
console.log(Object.is(0, -0), 0 === -0); // false true

// ---- Logical ----
console.log(true && false); // false
console.log(true || false); // true
console.log(!true); // false

// && aur || sirf true/false nahi, actual value bhi return karte hain
console.log("Harender" || "Default"); // Harender (pehli truthy value)
console.log("" || "Default"); // Default
console.log(0 || 10); // 10
console.log("hello" && "world"); // world (dono truthy ho toh last value)
console.log(0 && "world"); // 0 (pehli falsy value pe ruk jata hai)

// Nullish coalescing ??: sirf null ya undefined pe fallback
console.log(0 ?? 10); // 0
console.log("" ?? "Default"); // "" (khaali string print hogi)
console.log(null ?? "Default"); // Default
console.log(undefined ?? "Default"); // Default

// Optional chaining ?.: null/undefined pe error ke bajaye undefined deta hai
const user = null;
console.log(user?.name); // undefined (bina ?. ke TypeError aata)
const user2 = { profile: { city: "Delhi" } };
console.log(user2?.profile?.city); // Delhi
console.log(user2.address?.city); // undefined

// ---- Ternary (chhota if-else) ----
const result = isPassed ? "PASS" : "FAIL";
console.log(result);


// ---------------------------------------------------------------------
// 8. TRUTHY AND FALSY
// ---------------------------------------------------------------------
// Falsy values sirf 8 hain: false, 0, -0, 0n, "", null, undefined, NaN
console.log(Boolean(false), Boolean(0), Boolean(-0), Boolean(0n));
console.log(Boolean(""), Boolean(null), Boolean(undefined), Boolean(NaN));

// Baaki sab truthy hota hai, ye surprising values bhi:
console.log(Boolean("0"), Boolean("false"), Boolean(" "), Boolean(-1));
console.log(Boolean([]), Boolean({}), Boolean(function () {}));

// !! (double not) = kisi bhi value ko boolean mein badalne ka shortcut
console.log(!!"hello", !!"", !!0, !!{});


// ---------------------------------------------------------------------
// 9. STRINGS IN DEPTH (Playwright mein bahut kaam aayega)
// ---------------------------------------------------------------------
const msg = "  Hello Playwright  ";
console.log(msg.length); // 20 (spaces bhi count hote hain)
console.log(msg.trim()); // aage-peeche ke spaces hata deta hai
console.log(`[${"  x ".trimStart()}]`, `[${"  x ".trimEnd()}]`);

const s = "Hello, Playwright!";
console.log(s.length); // 18

// Index access
console.log(s[0], s.charAt(1), s.at(-1)); // H e !   (at(-1) = last character)
console.log(s[100], JSON.stringify(s.charAt(100))); // undefined ""

// Search karna
console.log(s.indexOf("l"), s.lastIndexOf("l")); // 2 8 (pehla 'l' Hello mein, aakhri Playwright mein)
console.log(s.indexOf("xyz")); // -1 (nahi mila)
console.log(s.includes("Play"), s.startsWith("Hello"), s.endsWith("!"));

// Substring nikalna
console.log(s.slice(7)); // Playwright!
console.log(s.slice(-11, -1)); // Playwright (negative index peeche se count hota hai)
console.log(s.substring(0, 5)); // Hello
console.log(s.slice(0, 5)); // Hello (slice aur substring almost same, slice negative support karta hai)

// Case
console.log(s.toUpperCase());
console.log(s.toLowerCase());
console.log("Hello".toLowerCase() === "hello"); // true (case-insensitive compare ka tareeka)

// Replace
console.log(s.replace("l", "L")); // sirf pehla match replace hota hai
console.log(s.replaceAll("l", "L")); // saare match replace hote hain

// Split aur join
console.log(s.split(", ")); // array banata hai
console.log(["a", "b", "c"].join("-")); // a-b-c

// Padding aur repeat
console.log("5".padStart(3, "0"), "5".padEnd(3, "*")); // 005 5**
console.log("ab".repeat(3)); // ababab

// Compare aur character codes
console.log("apple".localeCompare("banana"), "b".localeCompare("a"), "a".localeCompare("a")); // -1 1 0
console.log("A".charCodeAt(0), String.fromCharCode(66)); // 65 B

// Strings immutable hoti hain: original kabhi change nahi hoti,
// har method ek NAYI string return karta hai.
const orig = "abc";
const up = orig.toUpperCase();
console.log(orig, up); // abc ABC


// ---------------------------------------------------------------------
// 10. TRICKY INTERVIEW SNIPPETS (pehle output guess karo!)
// ---------------------------------------------------------------------
console.log([] + []); // "" (khaali string)
console.log([] + {}); // [object Object]
console.log(typeof typeof 1); // string (typeof hamesha string deta hai)
console.log("b" + "a" + +"a" + "a"); // baNaNa (+"a" = NaN)
console.log(null >= 0, null > 0, null == 0); // true false false
console.log([] == false, [] == ![]); // true true
console.log(NaN == NaN, NaN != NaN); // false true
console.log(1 < 2 < 3, 3 > 2 > 1); // true false
console.log("2" + 2 * "2"); // "24"
console.log(0.1 * 3); // 0.30000000000000004
console.log(parseInt("08"), parseInt(0.0000005), parseInt(null)); // 8 5 NaN


// ---------------------------------------------------------------------
// RECAP: Day 1 mein kya seekha
// ---------------------------------------------------------------------
// [x] console.log, comments, escape characters, strict mode
// [x] const / let / var, scope, shadowing, hoisting preview
// [x] Template literals (multi-line aur expressions)
// [x] 7 primitive types + object, typeof, primitive vs reference
// [x] Numbers: NaN, Infinity, floating point, Math, toFixed
// [x] Type conversion: explicit aur implicit
// [x] Operators: arithmetic, assignment, == vs ===, logical, ??, ?.
// [x] Truthy / Falsy (8 falsy values)
// [x] Strings: 25+ methods
// [x] Tricky interview snippets
console.log("Day 1 complete!");
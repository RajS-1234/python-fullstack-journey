// 1. STRING --> NUMBER  (using Number())
 
let z = "120";
let a = Number(z);
console.log(a);            // 120
console.log(typeof a);     // "number"
 
console.log(Number(""));   // 0  --> empty string converts to 0, not NaN
 
let a2 = "121ac";
let b2 = Number(a2);
console.log(b2);           // NaN: Not a number(Type of it is number)--> any non-numeric character breaks the whole conversion
console.log(typeof b2);    // "number"  --> NaN's type is still "number" (classic trap)
 
let a3 = true;
console.log(Number(true));   // 1
console.log(Number(false));  // 0
 
console.log(Number(null));       // 0    --> null is treated as "empty" -> 0
console.log(Number(undefined));  // NaN  --> undefined is "no value at all" -> NaN
 
 

// 2. NUMBER --> STRING  (using String())

let a4 = 10;
let b4 = String(a4);
console.log(b4);           // "10"
console.log(typeof b4);    // "string"
 
const c = null;
console.log(String(c));            // "null"       --> literal text "null", not the value null
console.log(typeof String(null));  // "string"
 
console.log(String(undefined));    // "undefined"  --> same idea, literal text
 


// 3. ANYTHING --> BOOLEAN  (using Boolean())

console.log(Boolean(0));          // false
console.log(Boolean(""));         // false
console.log(Boolean(null));       // false
console.log(Boolean(undefined));  // false
console.log(Boolean(NaN));        // false
console.log(Boolean(false));      // false
 
// ---- The ONLY 6 falsy values in JS are above this line ----
// Everything else is truthy, including these commonly-confused cases:
 
console.log(Boolean("0"));   // true  --> non-empty string, even though it "looks like" zero
console.log(Boolean([]));    // true  --> empty array is still an object
console.log(Boolean({}));    // true  --> empty object is still an object
console.log(Boolean(" "));   // true  --










// 1: null is loosely equal to undefined only

/*

what == actually does

== is called loose equality (or abstract equality). The core idea:

If the two values being compared are of the same type, == behaves exactly like === (strict equality) — compares value directly.
If the types are different, JS first tries to convert one or both operands to the same type, then compares.

*/


console.log(0 == false);  // true   → false → 0, then 0 == 0
console.log(0 == "");   // true   → "" → 0 (empty string converts to 0) 
console.log(0 == "0"  );  // true   → "0" → 0
console.log(false == "0")  // true   → false → 0, "0" → 0 
console.log(false == null ); // false  → null only equals null/undefined, no exceptions  ,, i want to know this resion
console.log(false == NaN );  // false  → NaN is never equal to anything — including itself — no matter what operator you use (== or ===).
console.log( false == undefined); // undefined == X is true only when X is undefined or null. For every other type, it's false — no exceptions.
// []  == ![]        // true   → ![] is false → 0; [] → ToPrimitive → "" → 0 → 0==0



/*

what === actually does

=== is called strict equality. The core idea:

Compare type first. If types differ → immediately false, no exceptions, no coercion attempted at all.
If types are the same → compare the actual values directly.



1. If Type(x) ≠ Type(y) → return false
2. If both are Number → compare numeric value (with NaN/±0 special rules below)
3. If both are String → compare character-by-character
4. If both are Boolean → compare directly (true===true, false===false)
5. If both are Object → compare by reference (same memory location)
6. If both are null → true
7. If both are undefined → true
8. If both are Symbol/BigInt → compare directly


*/

console.log(5 === 5); //  Same type → direct comparison
console.log("abc" === "abc"); 

console.log({} == {}); // Objects/arrays: compared by reference, not content
console.log([] === []); 

console.log(NaN == NaN);
console.log(+0 === -0); 






// console.log(null==undefined);

// in JavaScript, both null and undefined represent the absence of a value.
// undefined usually occurs when a variable is declared but not assigned a
// value, whereas null is explicitly assigned to indicate no value. Because 
// of this similarity, the double equals operator considers them equal, making 
// it easier to compare them. That’s why they’re treated as equal in this context.



// console.log(null==0);

// Essentially, you could say that null represents the absence of a value,
//  kind of like a pointer that doesn’t reference any memory address. On the 
//  other hand, 0 is an actual numeric value. Because of this distinction, 
//  null and 0 are not considered equal in JavaScript. This difference arises 
// from how JavaScript handles internal representation and its type system.
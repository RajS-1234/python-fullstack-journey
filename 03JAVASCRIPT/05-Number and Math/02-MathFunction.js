// Math object
// The built-in Math object has properties and methods for mathematical 
// constants and functions

/*
  Math is not a constructor, so you cannot create instances of it. Instead,
  you can use its properties and methods directly on the Math object itself.
  For example, you can access the value of π using Math.PI or calculate the 
  square root of a number using Math.sqrt().
*/

// Math properties and methods are static, which means you can access them directly on the Math object without creating an instance.


// math properties     

// 1. Math.PI Returns the value of π (pi)
console.log(Math.PI); // 3.141592653589793

// 2. Math.LN10 Returns the natural logarithm of 10
console.log(Math.LN10);

// 3. Math.SQRT2 Returns the square root of 2
console.log(Math.SQRT2);




// math methods

// 1. Math.abs(x) Returns the absolute value of x

console.log(Math.abs(-4)); // 4
console.log(Math.abs(0)); // 0


// // 2. Math.ceil(x) Returns the smallest integer greater than or equal to x
// console.log(Math.ceil(6.3)); // 7
// console.log(Math.ceil(-6.3)); // -6
// console.log(Math.ceil(6.1)); // 7


// 3. Math.floor(x) Returns the largest integer less than or equal to x
console.log(Math.floor(5.95));
// Expected output: 5

console.log(Math.floor(5.05));
// Expected output: 5

console.log(Math.floor(5));
// Expected output: 5

console.log(Math.floor(-5.05));
// Expected output: -6


// 4. Math.round(x) Returns the value of x rounded to the nearest integer
// console.log(Math.round(6.3)); // 6
console.log(Math.round(0.9));
// Expected output: 1

console.log(Math.round(5.95), Math.round(5.5), Math.round(5.05));
// Expected output: 6 6 5

console.log(Math.round(-5.05), Math.round(-5.5), Math.round(-5.95));
// Expected output: -5 -5 -6


// 5. max(x, y, z, ...) Returns the largest of zero or more numbers
console.log(Math.max(10,20,30,53.36)); // 53.36

// 6. min(x, y, z, ...) Returns the smallest of zero or more numbers
console.log(Math.min(10,20,30,53.36)); // 10


// 7. Math.pow(x, y) Returns the value of x to the power of y
console.log(Math.pow(2, 3)); // 8


// 8. Math.sqrt(x) Returns the square root of x
console.log(Math.sqrt(16)); // 4


// 9. Math.log(x) Returns the natural logarithm (base e) of x
console.log(Math.log(10)); // 2.302585092994046

// 10. Math.log10(x) Returns the base 10 logarithm of x     
console.log(Math.log10(20)); // 1.3010299956639813











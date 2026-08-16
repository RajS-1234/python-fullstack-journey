// // Number 

// Methods in Number Class in JavaScript

// There are two types:

//1. Static Methods (used directly with Number.)
//2. Instance Methods (used on number values)


// In JavaScript, the Number type mainly uses 3 symbolic values:

// 1. Infinity
// → Represents a number greater than any number
// Example:
console.log(1/0); // Infinity


// 2. -Infinity
// → Represents a number smaller than any number
// Example:
console.log(-1 / 0); // -Infinity

// 3. NaN (Not a Number)
// → Represents an invalid number result
// Example:
console.log("abc" / 2); // NaN
console.log(typeof NaN); // number
console.log(Number)

// Because NaN is a special numeric value defined by the JavaScript Number representation.


// You can use four types of number literals: decimal, binary, octal, and hexadecimal.

// 1. Decimal (Base 10)
// Normal numbers (0–9)

// let num = 100;
// console.log(num); // 100


// 2. Binary (Base 2)
// Only 0 and 1
// Starts with 0b

// let num = 0b1010;
// console.log(num); // 10

// 3. Octal (Base 8)
// Numbers from 0–7
//  Starts with 0o

// let num = 0o12;
// console.log(num); // 10


// 4. Hexadecimal (Base 16)
// Numbers 0–9 and A–F
// Starts with 0x

// let num = 0xA;
// console.log(num); // 10

// how it is all stored in memory?

// In JavaScript, all numbers are stored as 64-bit floating-point values (IEEE 754 standard). This means that even integers are stored in a format that can represent a wide range of values, including very large and very small numbers, as well as special values like Infinity and NaN. The precision of these numbers is limited to about 15-17 decimal places, which can lead to rounding errors in certain calculations.  




// // static properties of Number class

// const biggestNum = Number.MAX_VALUE;
// console.log(biggestNum); // 1.7976931348623157e+308

// const smallestNum = Number.MIN_VALUE;
// console.log(smallestNum); // 5e-324 

// const infiniteNum = Number.POSITIVE_INFINITY;
// console.log(infiniteNum); // Infinity

// const negInfiniteNum = Number.NEGATIVE_INFINITY;
// console.log(negInfiniteNum); // -Infinity

// const notANum = Number.NaN;
// console.log(notANum); // NaN




// Instance Methods of Number class



// let a=10;
// console.log(a);
// console.log(typeof a);

// let b=398745612.6821;
// console.log(b);
// console.log(typeof b);

// // 1.toString()	Converts number to string
// let str=a.toString();
// console.log(str);
// console.log(typeof str);


// // 2.toFixed(digit)	Rounds with fixed decimals and returns a string
// // digits = how many numbers you want after decimal
// let c=b.toFixed(2);
// console.log(c)
// console.log(typeof c)


// toprecision(digit)	Formats a number to a specified lengthth and returns a string
// digits = total digits (before + after decimal) you want in the number
// let d=1234.56789;
// console.log(d.toPrecision(5)); // 1234.6




/* 
   es type se karne par always Number class ka instance object banata hai
   and us object ka andar value store hota hai and us object ka address refference
   variable me store hota hai

*/


// let obj2={
//                name:"Sonu Kumar Manjhi"
// }


// console.log(obj1==obj2)

// // Non Primitive :Reference bases compare
// // Primitive : copy by value

// let a=10;
// let b=a;


// console.log(a==b);



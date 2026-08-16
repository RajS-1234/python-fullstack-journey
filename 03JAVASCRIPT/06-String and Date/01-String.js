// string

// const str1="rajneesh";
// const str2='rajneesh kumar';
// const day=18;
// const str3=`strike is comming 
//                soon on ${day}`;
// console.log(typeof str1);
// console.log(str1,str2,str3);

const str=`Hello Coder army Coder`;
// console.log(str.length);
// console.log(str[0]," ",str[1]);


// // string is immutable
// str[2]="S";
// console.log(str);



// // toUpperCase()-return new string
// console.log(str.toUpperCase());
// console.log(str);

// // toLowerCase()
// console.log(str.toLowerCase());
// console.log(str);



// indexof("string") -return frist index of string if found ,not return -1

// console.log(str.indexOf("Cod")); // it is find first occurence element 
// console.log(str.lastIndexOf("Cod")); // 
// console.log(str.includes('Cod')); //  hecks if a string contains a specific sequence (returns true/false).
// // search string is present or not - includes()



// // slice(start,end); end not include
// // slice(start); end include


// console.log(str.slice(2,20));
// console.log(str.slice(3)); 
// console.log(str.slice(-5));
// console.log(str.slice(-5,-1));

// console.log(str.substring(2,5)); // neg index not allow

// string operaction

// const a="rajneesh";
// const b="kumar";
// const c=a+" "+b;
// console.log(c);

// console.log(10+"rajneesh"+20);
// console.log(10+20+"nisha");


// // trim()

// The trim() method only removes whitespace from the very beginning (start) and the very end (last) of a string. It does not touch any spaces inside the middle of the string.

// const user="            rajneesh  kumar                        "
// console.log(user.trim());  
// console.log(user.trimStart());
// console.log(user.trimEnd());



// split()

// const names="rajneesh,sonu,radha,manav";
// const x=names.split(',');
// console.log(x[0]);
// console.log(x[1]);
// console.log(names.split(","));

















// 2. Essential String Methods

// slice(start, end)

/*

-> start: The zero-based index where extraction begins.
-> end (Optional): The zero-based index before which extraction ends.
  The character at this index is not included.


*/

// console.log(str.slice(0, 5));
// console.log(str.slice(5, 20));
// console.log(str.slice(4)); // Starts at index 4 and goes to the end

// 3. Negative Indices (Counting From the End)

//  Behavior: If an argument is negative, JavaScript treats it as str.length + argument. 
//  It essentially counts backward from the end of the string.

// console.log(str.slice(0, -6))
// console.log(str.slice(-6));
// console.log(str.slice(-5,-1));


// console.log(str.slice(7, 4))
// console.log(str.slice(20, 25));
// console.log(str.slice(4, 50));



// substring(start, end)

// 1. Parameter Swapping (start > end)

// console.log(str.substring(20,4)); // is automatically evaluated as str.substring(4, 20).


// 2.Negative Arguments are Treated as 0

// Rule: If either start or end is less than 0 (or is NaN), substring() treats it exactly as 0.

// console.log(str.substring(-3, 4));
// console.log(str.substring(4, -3)); // becomes str.substring(4, 0). Because 4 > 0, it swaps them to (0, 4).


// 3. Missing or Out-of-Bounds Arguments

// console.log(str.substring(4))
// console.log(str.substring(4, 100));
// console.log(str.substring(30,20))




// split(separator)

// separator (Optional): The character, string, or Regular Expression (Regex) that determines where each split occurs.
// limit (Optional): An integer that specifies the maximum number of splits to be found.
//                   Any elements past this limit are excluded from the array.

// console.log(str.split(" "));
// console.log(str.split(""));
// console.log(str.split());
// console.log(str.split("-"));

// 3. Using the limit Parameter
// console.log(str.split(" ",2));



// console.log(str.replace("Hello","rajneesh"));

// console.log(str.replace("Coders","a;ldsjf"))

// console.log(str.replaceAll("Coder","rajneesh"));




let fruits = ["Apple", "Banana", "Orange"];

// 1. Default (No argument provided) -> Uses commas
console.log(fruits.join()); 
// Output: "Apple,Banana,Orange"

// 2. Empty String ("") -> Glues everything together directly
console.log(fruits.join("")); 
// Output: "AppleBananaOrange"

// 3. Custom Separator
console.log(fruits.join(" - ")); 
// Output: "Apple - Banana - Orange"


let messyArray = ["John", null, "Doe", undefined];
console.log(messyArray.join(" ")); 
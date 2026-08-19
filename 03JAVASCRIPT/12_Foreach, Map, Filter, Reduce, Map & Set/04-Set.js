// Set 
// A Set is a built-in JavaScript object used to store a collection of unique values.

// Simple definition

// A Set is a collection where each value can appear only once.

// Creating a Set

let numbers = new Set();

console.log(typeof numbers);

numbers.add(10);
numbers.add(20);
numbers.add(30);

console.log(numbers);

// Duplicate values 
// If you try to add the same value again The duplicates are automatically ignored.

numbers.add(10);
numbers.add(20);


console.log(numbers);


// Set methods

// 1. add()
// Adds a value.

numbers.add(40);


// 2. has()
// Checks whether a value exists.

console.log(numbers.has(10)); // true
console.log(numbers.has(50)); // false


// 3. delete()
// Removes a value.

numbers.delete(10);
console.log(numbers);


// 4. size
// Returns the number of unique values.

console.log(numbers.size);


// 5. clear()
// Removes everything.

numbers.clear();


console.log(numbers); // empty set




// Very common use: Remove duplicates from an array


let arr = [1, 2, 2, 3, 3, 4, 4];

let uniqueArr = [...new Set(arr)];

console.log(uniqueArr);
// Map

// A Map is a built-in JavaScript data structure used to store data in key-value pairs.


// 1. Creating a Map


const student = new Map();
console.log(student);


// we can add data using set():

student.set("name", "Rajneesh");
student.set("age", 22);
student.set("city", "Coimbatore");

console.log(student);


// 2. Getting a value — get()

console.log(student.get("name"));
console.log(student.get("phone")); // undefine


// 3. Checking a key — has()

console.log(student.has("name")); // true
console.log(student.has("salary")); // false


// 4. Deleting a key — delete()
student.delete("age");
student.delete("phone"); // ignored

console.log(student);

// 5. Number of elements — size

console.log(student.size);



// 6. Map allows different types of keys

student.set({salary : 2000, phone: 9334535844},"detail");
student.set([60, 70, 80, 90],"mark");
student.set(()=>{console.log("i am key of Map")},"function");

// console.log(student);



// 7. Iterating over a Map

for(let [key, value] of student) {
               console.log(key, value);
}
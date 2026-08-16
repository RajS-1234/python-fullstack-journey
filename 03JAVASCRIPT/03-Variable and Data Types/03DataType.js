// Data types

// primitive data types

// number,string,boolean,undefined,null,bigint,symbol


//number

/**
 The lowercase number represents actual data. It is the primitive data type that JavaScript uses to store any kind of number—whether it is an integer, a decimal, a negative number, or special values like NaN (Not a Number) and Infinity.
 */

// let a = 10;
// let b = 2.36;
// console.log(a,b);
// console.log(typeof a);
// console.log(typeof b);


// // string

// let c = "Strike is coming";
// let d = 'Anjali';
// console.log(typeof d);
// console.log(c,d);



// // boolean

// let login = true;
// let f = false;
// console.log(typeof f);
// console.log(login, f);



// undefined

// console.log("--------------------- let");
// let user;
// let x=undefined;
// console.log(typeof user);
// console.log(typeof x);
// console.log(x);
// console.log(user);


// const p;
// console.log(p);


// console.log("------------------ var");
// var y;
// console.log(typeof y);
// console.log(y);
// console.log(user);



// bigint

// let num = 23216378261783213461n;
// console.log(typeof num);
// console.log(num);



// null

// let weather = null;
// console.log(typeof weather);  // object Not a Null imp
// let weather = current_weather("Dwarka")

// // 25
// // null
// // undefined


//symbol

// const id1 = Symbol("id");
// const id2 = Symbol("id");
// console.log(typeof id2);
// console.log(id2==id1);






// Non Primitive Data type

// array, object, function

// object

// Rohit 12312 18 gen

// user object type ke data contain kar raha hai
// object unorderlist and orderlist

let user = {
    name:"Rohit",
    account:12312,
    age:18,
    category:'gen'

// //         0:"Rohit",
// //         1:12312,
// //         2:18,
// //
// //         3:'gen'

}


console.log(user)
console.log(user['name'],user.age);
console.log(typeof user);
console.log(user.constructor.name);
console.log(user instanceof Object);    
console.log(Object.prototype.toString.call(user));



// array

// array is a specail case of Object class
// array order list 

// let arr = [10,20,11,"Rohit",true];
// // console.log(Object.prototype.toString.call(arr));
// console.log(typeof arr);  // object
// console.log(typeof user); // object

// console.log(Array.isArray(arr));
// console.log(arr instanceof Array);
// console.log(arr.constructor.name);
// console.log(arr);


// defenetly it is an array but technicaly  it is a an object





// // function

// function is a specail case of object 

// let s =function add(){
//     console.log("Hello");
// }
// console.log(typeof s);
// console.log(s)


// // Function
// // Arr,OB,FUN-INTERNALLY OBJECT
// // why type of function is function not a object

// function f1()
// {
//         console.log("MysirG");
// }

// This function can have properties:

// f1.x=10
// console.log(f1.x);
// console.log(f1 instanceof Object);
// console.log(f1 instanceof Function); // inheitance ho raha hai object ek type hai jiska ek subtype hai function
// console.log(f1 instanceof Array);
// console.log(f1);
// console.log(typeof f1); 
// console.log(Object.prototype.toString.call(f1));



// function counter()
// {
//         counter.count++;
// }
// counter.count=0;
// counter();
// counter();
// counter();

// counter.showCount=function(){
//         console.log(counter.count);
// }

// counter.showCount();
// console.log(counter.count);
// f1 ek function and like x function ki bhi property ho sakti hai

// object ke pass property hota hai it means member variable 






// Concept of NULL 

// ham vaiable me value change karne ke sath sath data ke types bhi change karte hai

// internally har data ke piche tagging kiya jata this
// jab ham string Number lete hai to inke piche tagging kiya jata hai 

// iske piche prefix ke roop ke binary code likh diya jata hai wo ye 
// specify karta hai hai eska type kaya hai


// koi data object type ka hai 

/*

In the very early JavaScript implementation, values were stored in memory like this:

[ type tag | actual value ]

✅ Objects Were Stored as Pointers

Objects are stored in memory using references (addresses).

Example:

let obj = {name: "Raj"};


Internally:

tag = 0 (means object)

value = memory address of object

Like:

[0 | 0x12345]


✅ What About null?

null means:

no object reference

So JavaScript stored it as:

[0 | 0x00000]


Means:

tag = 0 (object type)

value = 0 (null pointer)

So null was treated like:

object pointer that points to nothing


✅ That’s the Real Bug

So when you do:

typeof null


JavaScript checks the tag:

tag = 0

therefore it says "object"

Even though the pointer is empty.

✅ Why Tag 0?

Because in low-level languages like C:

object references are pointers

NULL pointer is represented as 0

So JavaScript designers copied this approach.

✅ Simple Analogy

Think like this:

Value	Tag	Address
real object	0	0xABC
null	0	0x000

Both have object tag, but null has no address.

✅ Modern Explanation

Even today:

null is a primitive

but typeof null is wrong because of this old memory-tag mistake

✅ Interview Line

You can say:

typeof null returns "object" due to a legacy bug from the first JavaScript implementation, where null was represented as a null pointer with the same type tag as objects.

/*-------------------------------------------------------------------------------------------------------------------------------------------------------------- */




// Primitive data type is immutable


// let a = 10;
// let b = a;

// b = 20;
// console.log(a,b);

// primitive Data types

// let str = "Rohit";
// str[0]='M';
// // str = "Mohan";
// console.log(str);


// Non primitive data type mutable

// let arr = [10,20,30,40];
// arr.push(90);
// arr[0] = 70;
// console.log(arr);
// let arr1=arr;

// console.log(arr1)  // Non-Primitive Data types copy the reference


// let obj ={
//     name:"Mohan",
//     age:20
// }
// Obj.name="Rajneesh";

// let obj2 = obj;

// obj2.name = "Rohan";

// console.log(obj);




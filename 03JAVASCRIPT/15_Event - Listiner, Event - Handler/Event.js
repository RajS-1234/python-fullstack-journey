// 1. BASIC onclick METHOD

// HTML Example:
// <h1 id="first" onclick="handleonclick()">hello coder army </h1>

// function handleonclick() {
//     const temp = document.getElementById("first");
//     temp.textContent = "strike is coming soon";
// }


// =========================================================
// 2. onclick PROPERTY METHOD
// =========================================================

// Problem:
// Only ONE function works.
// Latest function overrides old function.
// onclick function define for single Element of properties
// if we define multiple function then latest function change the complete behaviout of Element
// one fuction override the second function

// const element = document.getElementById("first");

element.onclick = function handleonclick() {
    element.textContent = "strike is coming soon";
    element.style.backgroundColor = "brown";
};

// This overrides the previous onclick function

element.onclick = function handleonclick() {
    element.textContent = "I am Rajneesh Kumar";
};

// ======================================================
// 3. OBJECT PROPERTY OVERRIDE EXAMPLE
// ======================================================

let a = {
  b: 20,
};

a.b = 10;
a.b = 50; // latest value overrides old value

console.log(a.b); // 50

// ======================================================
// 4. WHY onclick OVERRIDES
// ======================================================

// onclick is a SINGLE property.
// So only one function can stay at a time.
// Second function overrides first function.

/*
element.onclick = function () {
    console.log("First");
};

element.onclick = function () {
    console.log("Second");
};

// Output:
// Second
*/

// ======================================================
// 5. addEventListener() METHOD
// ======================================================

// Best and modern method

// Multiple functions can work together
/*
element.addEventListener("click", () => {
    element.textContent = "strike is coming soon";
    element.style.backgroundColor = "red";
    element.style.fontSize = "60px";
});

element.addEventListener("click", () => {
    element.textContent = "I am good programmer";
    element.style.fontWeight = "bold";
});
*/

// ======================================================
// 6. MULTIPLE EVENT LISTENERS EXAMPLE
// ======================================================

// Multiple event listeners work together
// No function overrides another function

/*
element.addEventListener("click", () => {
    console.log("First Function");
});

element.addEventListener("click", () => {
    console.log("Second Function");
});

element.addEventListener("click", () => {
    console.log("Third Function");
});
*/

// Output:
// First Function
// Second Function
// Third Function

// ======================================================
// 7. EVENT LISTENER ON SINGLE CHILD
// ======================================================

const child1 = document.getElementById("child1");

child1.addEventListener("click", () => {
  child1.textContent = "I am child1 clicked";
});

// ======================================================
// 8. LOOP THROUGH CHILDREN
// ======================================================

const parent = document.getElementById("parent");

console.log(parent.children);

for (let child of parent.children) {
  console.log(child);

  child.addEventListener("click", () => {
    child.textContent = "I am child";
  });
}

// ======================================================
// 9. EVENT PROPAGATION
// ======================================================

// Three Phases:
// 1. Capture Phase   (Top -> Down)
// 2. Target Phase    (Target Element)
// 3. Bubbling Phase  (Bottom -> Up)

// const grandparent = document.getElementById("grandparent");

// grandparent.addEventListener(
//     "click",
//     (e) => {
//         console.log("I am grandparent");
//     },
//     true // Capture phase
// );

// const parent2 = document.getElementById("parent");

// parent2.addEventListener(
//     "click",
//     (e) => {
//         console.log("I am parent");
//     },
//     false // Bubbling phase
// );

// const child = document.getElementById("child");

// child.addEventListener(
//     "click",
//     (e) => {
//         console.log("I am child");
//     },
//     true // Capture phase
// );

// ======================================================
// 10. CAPTURE vs BUBBLING
// ======================================================

/*

Capture Phase (true)
---------------------
Top -> Down

grandparent
    ↓
parent
    ↓
child


Bubbling Phase (false)
-----------------------
Bottom -> Up

child
   ↑
parent
   ↑
grandparent

*/

// ======================================================
// 11. EVENT OBJECT
// ======================================================

// grandparent.addEventListener("click", (event) => {

//     // Which element triggered event
//     console.log(event.target);

//     // Event type
//     console.log(event.type);

//     // Listener attached element
//     console.log(event.currentTarget);

//     // Mouse position
//     console.log(event.clientX, event.clientY);

//     // Complete event object
//     console.dir(event);
// });

// ======================================================
// 12. IMPORTANT EVENT OBJECT PROPERTIES
// ======================================================

/*

event.type
-----------
Tells which event occurred

Example:
click
mouseover
keydown


event.target
--------------
Element that triggered the event


event.currentTarget
--------------------
Element where listener is attached


event.clientX , event.clientY
------------------------------
Mouse position in browser window


console.dir(event)
-------------------
Shows complete event object

*/

// ======================================================
// 13. FINAL SUMMARY
// ======================================================

/*

onclick
--------
- Old method
- Only one function works
- New function overrides old function


addEventListener
----------------
- Modern method
- Multiple functions can work together
- Best practice


Event Propagation
------------------
1. Capture Phase
2. Target Phase
3. Bubbling Phase


Event Object
--------------
Gives information about the event

*/

//          console.log(event.type);  //It tells which type of event occurred.
//          console.log(event.target); // It tells which HTML element triggered the event.
//          console.log(event.currentTarget); // It tells which element the event listener is attached to.
//           console.log(event.clientX,event.clientY);  // hese give the mouse position in the browser window.
//          console.dir(event);

// })

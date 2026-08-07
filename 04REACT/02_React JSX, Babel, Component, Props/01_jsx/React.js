// const element = React.createElement("h1",{id:"tittle"},"hello i am rajneesh kumar");
// console.log(typeof element); // object

// // const element2=React.createElement("div",null,element);

// // problem is

// const element2=React.createElement("div",null,
//         [React.createElement("h1",{id:"tittle"},"hello i am rajneesh kumar"),
//         React.createElement("h2",{id:"tittle_1"},"app kaise ho")],     
// );

// // const root = document.getElementById("root"); // old Method

// const root =ReactDOM.createRoot(document.getElementById("root")); // new Method
// root.render(element2);






// optimization of code


// JSX Flow

// JSX

const element = (
  <h1 id="title" className="first">
    Hello Coder Army
  </h1>
);


// Babel converts JSX into:

// const element = React.createElement(
//   "h1",
//   {
//     id: "title",
//     className: "first"
//   },
//   "Hello Coder Army"
// );

// React.createElement() returns a React Element (JavaScript Object)

// {
//   type: "h1",
//   props: {
//     id: "title",
//     className: "first",
//     children: "Hello Coder Army"
//   }
// }

// ReactDOM renders the React Element into the browser

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);

// Check the React Element

console.log(element);


/*
Output:

{
  type: "h1",
  props: {
    id: "title",
    className: "first",
    children: "Hello Coder Army"
  }
}
*/


// Flow

/*
JSX
 ↓
Babel
 ↓
React.createElement()
 ↓
React Element (JavaScript Object)
 ↓
ReactDOM
 ↓
Real DOM (HTML)
*/




// Fragments in React


// Fragment groups multiple JSX elements
// without creating an extra HTML element.


// Error: A component must return one parent element.

// React.createElement("h1",null,"hello");
// React.createElement("h1",null,"kaise ho app");

// const element = (
//   <h1>Hello</h1>
//   <h2>How are you?</h2>
// );


// Wrap with <div>

// const element = React.createElement(
//   "div",
//   null,
//   [
//     React.createElement("h1", null, "Hello"),
//     React.createElement("h2", null, "How are you?")
//   ]
// );

// const element = (
//   <div>
//     <h1>Hello</h1>
//     <h2>How are you?</h2>
//   </div>
// );


// Output

// <div>
//   <h1>Hello</h1>
//   <h2>How are you?</h2>
// </div>


// Wrap with React.Fragment

// import React from "react";

// const element = (
//   <React.Fragment>
//     <h1>Hello</h1>
//     <h2>How are you?</h2>
//   </React.Fragment>
// );


// Output

// <h1>Hello</h1>
// <h2>How are you?</h2>


// Short syntax (Most Used)

// const element = (
//   <>
//     <h1>Hello</h1>
//     <h2>How are you?</h2>
//   </>
// );


// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(element);

// Remember

// <div>              -> Adds an extra HTML element.
// <React.Fragment>   -> No extra HTML element.
// <>...</>           -> Short form of React.Fragment.

/*-------------------------------------------------------------------------------------------------------------------- */









// React Component

// A React component is a JavaScript function or class that returns HTML-like code (JSX) to show on the screen.

// function App(){
//     return (
//         <h1>Hello Coder Army {name}</h1>
//     );
// }


// root.render(App());
// root.render(<h1>Hello Coder </h1>);
// root.render(<App/>);

// const a=App();
// root.render(a);



// React Component as function pass argument

// how to write js expression in jsx 

// function App(name){
//     return (
//         <h1>Hello Coder Army {name}</h1>
//     );
// }

// const a=App("Rajneesh");
// root.render(a);





// ======================================================
// JSX EXPRESSIONS
// ======================================================


// {} --- // with the help of this symble we can write any expression of js which produce single result
// Anything inside {} in JSX is called a JSX expression.
// You can write any JavaScript expression that returns a value.


// ======================================================
// 1. NUMBER
// ======================================================

// const element = (
//   <h1>I am Rajneesh {12}</h1>
// );

// // Output:
// // I am Rajneesh 12


// // ======================================================
// // 2. STRING
// // ======================================================

// const element = (
//   <h1>I am Rajneesh {"from Bihar"}</h1>
// );

// // Output:
// // I am Rajneesh from Bihar


// // ======================================================
// // 3. HTML (JSX) ELEMENT
// // ======================================================

// const element = (
//   <div>
//     <h1>I am Rajneesh</h1>
//     {<h2>Full Stack Developer</h2>}
//   </div>
// );

// // Output:
// // I am Rajneesh
// // Full Stack Developer


// // ======================================================
// // 4. BOOLEAN, NULL, UNDEFINED
// // ======================================================

// // These values are valid JSX expressions,
// // but React does NOT display them on the screen.

// const element = (
//   <div>
//     {true}
//     {false}
//     {null}
//     {undefined}
//   </div>
// );

// // Output:
// // Nothing is displayed.


// // ======================================================
// // 5. OBJECT (NOT ALLOWED)
// // ======================================================

// // Objects cannot be rendered directly.

// // 

// const element = (
//   <h1>
//     {{ name: "Rajneesh", age: 21 }}
//   </h1>
// );

// // Error:
// // Objects are not valid as a React child.


// // ======================================================
// // 6. VARIABLES
// // ======================================================

// const name = "Rajneesh";

// const element = (
//   <h1>Hello {name}</h1>
// );

// // Output:
// // Hello Rajneesh


// // ======================================================
// // 7. ARITHMETIC EXPRESSIONS
// // ======================================================

// const element = (
//   <h1>{10 + 20}</h1>
// );

// // Output:
// // 30


// // ======================================================
// // 8. CONDITIONAL (TERNARY OPERATOR)
// // ======================================================

// const age = 20;

// const element = (
//   <h1>
//     Voting Status:
//     {
//       age >= 18
//         ? <h2>You are eligible to vote.</h2>
//         : <h2>You are not eligible.</h2>
//     }
//   </h1>
// );


// // ======================================================
// // 9. LOGICAL && OPERATOR
// // ======================================================

// const isLoggedIn = true;

// const element = (
//   <div>
//     {isLoggedIn && <h2>Welcome Back!</h2>}
//   </div>
// );

// // If isLoggedIn is false,
// // nothing will be displayed.


// // ======================================================
// // 10. ARRAY
// // ======================================================

// const courses = ["HTML", "CSS", "JavaScript", "React"];


// // ------------------------------------------------------
// // Wrong Way
// // ------------------------------------------------------

// const element = (
//   <ul>
//     {courses}
//   </ul>
// );

// // Output:
// // HTML,CSS,JavaScript,React
// // (Not as list items)


// // ------------------------------------------------------
// // Array of JSX Elements
// // ------------------------------------------------------

// const element = (
//   <ul>
//     {[
//       <li>HTML</li>,
//       <li>CSS</li>,
//       <li>JavaScript</li>,
//       <li>React</li>
//     ]}
//   </ul>
// );


// // Output:
// // • HTML
// // • CSS
// // • JavaScript
// // • React


// // ------------------------------------------------------
// // Best Way: map()
// // ------------------------------------------------------

// const courses = ["HTML", "CSS", "JavaScript", "React"];

// const element = (
//   <ul>
//     {
//       courses.map(course => (
//         <li>{course}</li>
//       ))
//     }
//   </ul>
// );


// // Output:
// // • HTML
// // • CSS
// // • JavaScript
// // • React


// // ======================================================
// // Behind the Scenes
// // ======================================================

// // JSX

// <ul>
//   <li>HTML</li>
//   <li>CSS</li>
// </ul>


// // React converts it approximately into:

// React.createElement(
//   "ul",
//   null,
//   React.createElement("li", null, "HTML"),
//   React.createElement("li", null, "CSS")
// );


// // =============================
// // 8. Object Properties
// //==============================

// const user = {
//   name: "Rajneesh",
//   age: 20
// };

// const element = <h1>{user.name}</h1>


// // Output:
// // 30


// // function call 

// // function greet() {
// //   return "Hello!";
// // }

// // <h1>{greet()}</h1>


// // // Method call 
// // const name = "rajneesh";

// // <h1>{name.toUpperCase()}</h1>




// // ======================================================
// // WHAT IS ALLOWED INSIDE {}
// // ======================================================
// // ======================================================
// // ALLOWED INSIDE {}
// // ======================================================

// // Number
// {100}

// // String
// {"Hello"}

// // Variable
// {name}

// // Arithmetic Expression
// {10 + 20}

// // Function Call
// {greet()}

// // Method Call
// {name.toUpperCase()}

// // Object Property
// {user.name}

// // Array Element
// {courses[0]}

// // Ternary Operator
// {age >= 18 ? "Yes" : "No"}

// // Logical &&
// {isLoggedIn && <h2>Welcome</h2>}

// // map()
// {courses.map(course => <li>{course}</li>)}


// // ======================================================
// // NOT ALLOWED INSIDE {}
// // ======================================================

// // if statement
// // for loop
// // while loop
// // switch statement

// // Wrong
// {
//     // if (age > 18) {}
// }

// // Instead use

// {
//     age > 18
//         ? <h2>Eligible</h2>
//         : <h2>Not Eligible</h2>
// }







// props

// hma kuc function ko call kiya and multiple value ko pass kar diya 

// const ab = {backgroundColor:"orange", color:"white"}
// const element =<h1 id="frist" className="tittle" style={{backgroundColor:"orange", color:"white"}}>hello i am rajneesh kumar </h1>

// first js expression ,second object


// function App(props){
//     return (
//         <h1>Hello Coder Army {props.name} {props.age}</h1>
//     )
// }


// {
//     name : "Rajneesh",
//     age : 25            
// }

// const element = <App name="Rajneesh" age={25}></App>   
// why this type of fuction beacouse jsx want like htlm 


// concept

// why function name first start from capital letter

// in html every tag element start from small letter ex -h1,h2

// when we are creating custom tag then always first letter start from captial for diff

// if tag are custom ,then first convert React.createElement("App",null,) , after convert App call



// Project Structure


// function  Header(props){
//         return(
//             <h1>Header Component {props.name} {props.city} </h1>
//                // <h1>Header Component {name} {city} </h1>  // destructuring {name, city}
//         )       
// }

// function Main(props){
//      return(
//         <>
//         <h2>Hi {props.user.name}</h2>
//         <h3>{props.user.age>18? "Ypur are eligible for vote": "Your are not eligible for vote"}</h3>
//         <p>Your city is {props.user.city}</p>
//         </>     
//      )
// }


// function Footer(){

//     return (
//         <h3>Thansk for visiting our website</h3>
//     )
// }

// function  App(){
//        return(
//            <>
//              <Header name="Rajneesh" city="siwan"></Header> 
//              <Main user={{name:"Rajneesh", age:25, city:"siwan"}}></Main>  
//              <Footer></Footer>
//            </>      
//        )        
               
// }


// const root=ReactDOM.createRoot(document.getElementById("root"));
// root.render(<App></App>);

// App();
//<App/>






















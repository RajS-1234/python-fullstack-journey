import { useState } from "react";


// in react we can not  do direct dom manipulation
// this is work of reactdom
// react tell to the reactdom, and reactdom update the dom

// react component

// function App() {

//     let count = 0;

//     function IncremntNumber() {

//         count++;

//         const para = document.querySelector("p");
//         para.textContent = `counter : ${count}`; // dom manipulation


//         const button = document.querySelector("button");
//         button.textContent = `counter : ${count}`;

//         console.log(count);
//     }

//     return (
//         <>
//             <p>count : {count}</p>
//             <button onClick={IncremntNumber}>Increment</button>
//         </>
//     );
// }



// optimized solution using useState hook

// react give power in term of hooks, which is fucntion in react, 
// hooks are use to manage state in react component
// state is a variable which is used to store data in react component
// useState is a hook which is used to manage state in react component


// useState , count = 2, setCount
// setCount count ki value ko update kar sakte ho, and App function ko re-render kar sakte

function App() {

    let [count, setCount] = useState(0);

    function IncremntNumber() {

        setCount(count + 1); // hook function

    }

    return (
        <>
            <p>count : {count}</p>
            <button onClick={IncremntNumber}>Increment</button>
        </>
    );
}   




// think how to create a counter without using useState hook,
//  and without doing direct dom manipulation

// let count=0;
// function App() { // again function call
    
//   function increment(){
//      count++;
//   }
  
//     return(
//     <>
//     <p> counter : {count} </p> 
//     <button onClick={increment}>Increment {count}</button> 
//     </>
//   )
// }



export default App;


 
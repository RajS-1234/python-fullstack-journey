import { useState } from "react";
import { useContext } from "react";
import { CounterContext } from "./CounterContext";



// function Counter({count,setCount}) {
//   // const [count, setCount] = useState(0);

//   const increment = () => {
//     setCount((prevCount) => prevCount + 1);
//   };

//   const decrement = () => {
//     setCount((prevCount) => prevCount - 1);
//   };

//   const reset = () => {
//     setCount(0);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "30px" }}>
//       <h1>Counter App</h1>

//       <h2>Count: {count}</h2>

//       <button onClick={increment}>Increment</button>

//       <button onClick={decrement} style={{ margin: "0 10px" }}>
//         Decrement
//       </button>

//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }



function Counter() {
  const { count, increment, decrement, reset } =
    useContext(CounterContext);
    
  return (
    <div>
      <h2>Counter: {count}</h2>

      <button onClick={increment}>Increment</button>

      <button onClick={decrement}>Decrement</button>

      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;
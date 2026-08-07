import { useContext } from "react";
import { CounterContext } from "./CounterContext";

// function Display({ count }) {
//   return (
//     <div
//       style={{
//         margin: "20px 0",
//         padding: "10px",
//         border: "1px solid #ccc",
//       }}
//     >
//       <h2>Current Counter Value: {count}</h2>
//     </div>
//   );
// }

function Display() {
  const { count } = useContext(CounterContext);

  return (
    <div
      style={{
        margin: "20px 0",
        padding: "10px",
        border: "1px solid #ccc",
      }}
    >
      <h2>Current Counter Value: {count}</h2>
    </div>
  );
}

export default Display;

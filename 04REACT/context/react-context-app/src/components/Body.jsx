import Counter from "./Counter";

// function Body({count,setCount}) {
//   return (
//     <main style={{ padding: "20px", textAlign: "center" }}>
//       <h2>Welcome to the React Counter App</h2>

//       <p>
//         This project demonstrates how to manage state in React using the
//         <strong> useState </strong> hook. Click the buttons below to increment,
//         decrement, or reset the counter.
//       </p>

//       <p>
//         In the next step, we will replace <strong>useState</strong> with the
//         <strong> Context API</strong> so that multiple components can share the
//         same counter state without passing props.
//       </p>

//       <Counter count={count} setCount={setCount} />
      
//     </main>
//   );
// }




function Body() {
  return (
    <main style={{ padding: "20px", textAlign: "center" }}>
      <h2>Welcome to the React Counter App</h2>

      <p>
        This project demonstrates how to manage state in React using the
        <strong> useState </strong> hook. Click the buttons below to increment,
        decrement, or reset the counter.
      </p>

      <p>
        In the next step, we will replace <strong>useState</strong> with the
        <strong> Context API</strong> so that multiple components can share the
        same counter state without passing props.
      </p>

      <Counter/>
      
    </main>
  );
}



export default Body;
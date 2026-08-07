// import { useState } from 'react'


// function App() {

//     let [count, setCount] = useState(0);

//     function IncremntNumber() {

//         setCount(count + 1); // hook function

//     }

//     return (
//         <>
//             <p>count : {count}</p>
//             <button onClick={IncremntNumber}>Increment</button>
//         </>
//     );
// }   


import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}



export default App;
import { useState, useRef } from "react";

function App() {
  // const [time, setTime] = useState(0);

  const intervalIdRef = useRef(null);


  function handleStart() {
    
    if(intervalIdRef.current!=null) {
      // clearInterval(intervalIdRef.current);
      return;
    }

    intervalIdRef.current = setInterval(() => {
      setTime((time) => time + 1);
    }, 1000);
  }

  function handleStop() {
    clearInterval(intervalIdRef.current);

  }

  function handleReset() {
    clearInterval(intervalIdRef.current);
    setTime(0);
  }

  return (
    <>
      <h1>StopWatch: {time}</h1>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </>
  );
}

export default App;
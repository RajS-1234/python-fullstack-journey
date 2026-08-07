import { useState } from "react";
import { useCallback } from "react";
import Child from "./Child";



function Call() {
    const [count, setCount] = useState(0);


    const greet = useCallback(()=>{
        console.log("hello",count);
    },[])


    // function greet() {
    //     console.log("Hello");
    // }

    return (
        <>
            <h2>{count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <Child greet={greet} />
        </>
    );
}

export default Call;
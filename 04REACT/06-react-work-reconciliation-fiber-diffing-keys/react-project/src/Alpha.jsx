import { useState } from "react";
import Counting from "./Counting"

function Alpha() {
       const [alpha,setalpha] = useState(["A","B","C"]) 
       
       function handlechange() {
               setalpha(["D",...alpha])
       }
       return (
           <>
            <button onClick={handlechange}>Increment</button>
            <div style={{display:"flex", justifyContent:"center", alignItems:"center", gap:"20px", flexWrap:"wrap"}}>
                 {alpha.map(alpha => <Counting name={alpha} key={alpha} ></Counting>)}
            </div>
           </>    
       )        
}

export default Alpha;
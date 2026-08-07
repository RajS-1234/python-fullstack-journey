import React, { useState } from 'react'; 
import { useEffect } from 'react'; 


function Time() {

  const [time, setTime] = useState(new Date().toLocaleTimeString());       
  
  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      console.log("hello");
    }, 1000); 
  },[]);  


    // this function have async function behaviour, every time when function re-render web browser api will call this function and setInterval will create new interval and it will cause memory leak, so we have to clear the interval when component unmounts, for that we have to return a function from useEffect and in that function we have to clear the interval using clearInterval method.
//   setInterval(()=>{
//                setTime(new Date().toLocaleTimeString())   
//                console.log("hello");  
//   },1000);


  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
    }}
  >
                
    <h2>Get Current Time : {time}</h2>

  </div>
);
};

export default Time;          










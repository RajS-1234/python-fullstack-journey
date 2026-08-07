import { useState } from 'react'
import Sum from './Sum';
import { useMemo } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [number,setNumber] = useState(10000);



  // function handleclick() {
  //   console.log("i am clicked");
  // }
  // handleclick();


  // function calculatePrime(){
    
  //   let total = 0;

  //   if(number>1)
  //     total++;

  //   for(let i=3;i<=number;i++){
  //     total++;
  //     for(let j=2;j<i;j++){
  //       if(i%j==0){
  //         total--;
  //         break;
  //       }
  //     }
  //   }

  //   return total;

  // }

  // const prime = calculatePrime();

  const prime = useMemo(()=>{
    
    let total = 0;

    if(number>1)
      total++;

    for(let i=3;i<=number;i++){
      total++;
      for(let j=2;j<i;j++){
        if(i%j==0){
          total--;
          break;
        }
      }
    }

    return total;

  },[number])

  console.log("app-render")

  return (
    <>
      <h1>Counter : {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <h1>Second Counter Number : {number} </h1>
      <button onClick={()=>setNumber(number + 1000)}>Increment Number</button>
      <h1>Calculate prime Number of Second Number {prime}</h1>
      <Sum number={number}></Sum>


      <button onClick={handleclick}>click</button>
      
    </>
  )
}

export default App;

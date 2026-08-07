import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p>This is the counter for react App</p>
      <h1>Counter :{count }</h1>
      <button onClick={()=>{setCount(count+1)}}>Increment</button>
      <button onClick={()=>{ setCount(count-1)}}>Decrement</button>
    </>
  )
}

export default App


// Meaning of light - weight and weight

// console.log(<h1>Hello Coder</h1>);

// const element = document.createElement('h1');
// element.textContent = "Hello Coder";

// console.dir(element);


// function Header(){

//     Counter();
// }

// function Apps(){

//     Header();
//     Main();
//     Footer();
// }


{/* <App>
    <Header>
        <Counter></Counter>
    </Header>
    <Main>
        <h1>Hello kaise Ho</h1>
        <Clock></Clock>
    </Main>
    <Footer></Footer>
</App> */}

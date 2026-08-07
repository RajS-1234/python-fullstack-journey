import { useState } from "react";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import CounterProvider from "./components/CounterContext";

// function App() {

//   const [count,setCount] = useState(0);

//   return (
//     <>
//        <Header count={count} />
//        <Body count={count} setCount={setCount} />
//        <Footer /> 

       


//     </> 
//   );
// }


function App() {
  return (
    <CounterProvider>
      <Header />
      <Body />
      <Footer />
    </CounterProvider>
  );
}

export default App;

// first state lift
// prop dilling 
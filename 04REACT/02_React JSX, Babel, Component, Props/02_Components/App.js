// React Component

// A React component is a JavaScript function or class that returns HTML-like code (JSX) to show on the screen.

function App() {
  return (
    <>
      <h1>Hello React!</h1>
      <p>Welcome to React with Babel.</p>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);









// root.render(<h1>Hello Coder </h1>);
// root.render(<App/>);

// const a=App();
// root.render(a);



// React Component as function pass argument

// how to write js expression in jsx 

// function App(name){
//     return (
//         <h1>Hello Coder Army {name}</h1>
//     );
// }

// const a=App("Rajneesh");
// root.render(a);


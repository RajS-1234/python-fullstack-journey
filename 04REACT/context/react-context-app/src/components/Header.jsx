import Display from "./Display";

// function Header({count}) {
//   return (
//     <header
//       style={{
//         textAlign: "center",
//         padding: "20px",
//         backgroundColor: "#f4f4f4",
//       }}
//     >
//       <h1>React Context API Tutorial</h1>

//       <p>
//         This project helps you understand how the React Context API works.
//         Instead of passing data through multiple components using props,
//         Context API allows you to share data globally with any component in
//         the application.
//       </p>

//       <Display count={count} />
//     </header>
//   );
// }




function Header() {
  return (
    <header
      style={{
        textAlign: "center",
        padding: "20px",
        backgroundColor: "#f4f4f4",
      }}
    >
      <h1>React Context API Tutorial</h1>

      <p>
        This project helps you understand how the React Context API works.
        Instead of passing data through multiple components using props,
        Context API allows you to share data globally with any component in
        the application.
      </p>

      <Display/>
    </header>
  );
}



export default Header;
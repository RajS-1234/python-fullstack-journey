import { useRef, useState } from "react";

function Login() {

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  console.log("Re-render");

  function handleSubmit(e) {
    e.preventDefault();

//     console.log("Email:", email);
//     console.log("Password:", password);
    console.log(emailRef.current.value);
    console.log(passwordRef.current.value); 
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          ref={emailRef}
//           value={email}
//           placeholder="Enter Email"
//           onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          ref={passwordRef}
//           value={password}
//           placeholder="Enter Password"
//           onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Login;
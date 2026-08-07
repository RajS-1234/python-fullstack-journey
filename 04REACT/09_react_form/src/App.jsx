import { useState } from 'react';
import { useForm } from "react-hook-form";

function App() {
  // const [name, setName] = useState("");
  // const [age, setAge] = useState("");
  // const [password, setPassword] = useState("");

  const {register, handleSubmit, formState: { errors }} = useForm();


  console.log("re-render");

  // function handleSubmit(e) {
  //   e.preventDefault();

  //   console.log("Name:", name);
  //   console.log("Age:", age);
  //   console.log("Password:", password);
  // }
  
  function handleForm(data) {
    console.log(data)
  }
  return (
    <div>
      <form onSubmit={handleSubmit(handleForm)}>

        <div>
          <label htmlFor=''>Name</label>
          <br />
          <input
            type="text"
            placeholder="Enter your name"
            {...register("name")}
          />
        </div>

        <br />

        <div>
          <label>Age</label>
          <br />
          <input
            type="number"
            placeholder="Enter your age"
            {...register("age")}
          />
        </div>

        <br />

        <div>
          <label>Password</label>
          <br />
          <input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
        </div>









        {/* <div>
          <label>Name:</label>
          <br />
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            min={2}
            max={15}
          />
        </div>

        <br />

        <div>
          <label>Age:</label>
          <br />
          <input
            type="number"
            placeholder="Enter your age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <br />

        <div>
          <label>Password:</label>
          <br />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div> */}

        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;

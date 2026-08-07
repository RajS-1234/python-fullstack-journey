import { useState } from "react";
import FruitList from "./Food";

function List() {
  const [fruits, setFruits] = useState([
    "Apple",
    "Banana",
    "Orange",
  ]);

  function addFruit() {
               
    // Mutate the original array
//     fruits.push("Mango");


 

    // Same array reference
//     setFruits(fruits);
    setFruits(["mango",...fruits])


    console.log(fruits);
  }

  return (
    <div>
      <h2>Fruit List</h2>
     
      {/* <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul> */}

      <FruitList fruits={fruits}></FruitList>

      <button onClick={addFruit}>
        Add Fruit
      </button>
    </div>
  );
}

export default List;
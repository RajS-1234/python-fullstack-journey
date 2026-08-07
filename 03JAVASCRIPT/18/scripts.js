console.log("hello world starts here");




// code

// const p1 = fetch("https://api.github.com/users");
// console.log(p1);




// // fullfield and rejected

// p1.then((response) => {
//     console.log("response is here");
//     // console.log(response) // it return a Response Object   
//     console.log(response.json()); // asyncronous code , it is take time to convert into json format, so we have to return it and use another then to get the data    
// });  



// const p2 = p1.then((response) => {
//     return response.json(); // asyncronous code , it is take time to convert into json format, so we have to return it and use another then to get the data    
// });

// console.log(p2); // it is pending because it is waiting for the response to convert into json format, so we have to use another then to get the data

// p2.then((response) => {
//     console.log("data is here");
//     console.log(response);
// });
// 





// promeise chaining
fetch("https://api.github.com/users")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log("Data is here");
    console.log(data);

    const div = document.getElementById("root");

    for (let i = 0; i < data.length; i++) {
      const img = document.createElement("img");

      img.src = data[i].avatar_url;

      div.appendChild(img);
    }
  })
  .catch((error) => {
    console.log(error);
  });
console.log("hello world ends here");
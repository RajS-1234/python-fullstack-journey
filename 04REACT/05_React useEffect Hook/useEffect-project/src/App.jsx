import { useState } from 'react'
import { useEffect } from 'react'




// function App () {

//   const [user,setuser] = useState([])
//   const [count,SetGithubUser] = useState(30)


//   useEffect(()=>{
    
//   async function GithubProfile() {

//     const response = await fetch(`https://api.github.com/users?page=3&per_page=${count}`);
//     const data = await response.json()
   
//     console.log(data);
//     console.log("hiii");

//     setuser(data);
    
//   }

//   GithubProfile();

//   },[count]);


  
//   // async function GithubProfile() {

//   //   const response = await fetch('https://api.github.com/users?page=3&per_page=30');
//   //   const data = await response.json()
//   //   console.log(data);

//   //   setuser(data);
    
//   // }

//   // GithubProfile();

//   return (
//    <>
//    <input type="Number" value={count} onClick={(e)=>{SetGithubUser(parseInt(e.target.value))}}/>
//     <div style={{ display: "flex",justifyContent: "center", alignItems: "center",flexWrap:"wrap" , gap:"10px"}}>
//       {user.map(user =>(
//         <div key={user.id}>
//           <img src={user.avatar_url} alt={user.login} style={{width:"100px", height:"100px"}}/>
//           <h2>{user.login}</h2>

//         </div>

//       ))}
//     </div>
//   </>
// );
// }

// export default App;







function App() {

  const [users, setUsers] = useState([])  
  const [text,setvalue] = useState("")
  const [count,Githubusers] = useState(30)

  
  useEffect(() => {
    async function GithubProfile() {
      const response = await fetch(`https://api.github.com/users?page=3&per_page=${count}`)
      const data = await response.json()

      console.log(data)
      setUsers(data)
    }
    GithubProfile();
  }, [count])  
  
  // function handlechange(e) {
  //   console.type(typeof e.target.value);
  // }



//   // async function GithubProfile() {

//   //   const response = await fetch('https://api.github.com/users?page=3&per_page=30');
//   //   const data = await response.json()
//   //   console.log(data);

//   //   setuser(data);
    
//   // }

//   // GithubProfile();



  return (
    <>
    <h1>Github User</h1>
    <input type="text" value={text.toUpperCase()} style={{margin: "20px"}} onChange={(e)=>{ setvalue(e.target.value)  }} />
    <input type="Number" value={count} onChange={ (e) => Githubusers(parseInt(e.target.value)) } />
    <div style={{display:"flex", justifyContent:"center", alignItems:"center", flexWrap:"wrap" , gap:"10px"}}>
        {users.map(user => (
          <div key={user.id}  >
            <img src={user.avatar_url} alt={user.login} style={{width:"100px", height:"100px"}}/>
            <h2>{user.login}</h2>
          </div>
        ))}
    </div>
    
    </>  
  )
 
}


export default App

















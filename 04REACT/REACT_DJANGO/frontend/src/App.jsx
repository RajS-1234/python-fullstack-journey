import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)
   
 useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:8000/app/photos/ ')
      const data = await response.json()
      console.log(data) 
      setData(data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }
  fetchData();   
  }, [])  

  return (
    <>
    <div>
      {
        data ? (
          <ul>
            {data.map((item) => (
              <li key={item.id}>
                <h3>{item.title}</h3>
                <img src={item.image} alt={item.title} />
              </li>
            ))}
          </ul>
        ) : (
          <p>Loading...</p>
        )
      }
    </div>
     
    </>
  )
}

export default App

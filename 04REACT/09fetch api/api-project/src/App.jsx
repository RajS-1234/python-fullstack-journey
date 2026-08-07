import { useEffect,useState } from "react";
import fetchPhotos from "./service/api";

function App() {
  const [photos, setPhotos] = useState([]);
  const [count,setCount] = useState(10);

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const data = await fetchPhotos(count); // Fetch 10 photos
        setPhotos(data);
      } catch (error) {
        console.error("Failed to fetch photos:", error);
      }
    };

    loadPhotos();
  }, [count]);

  return (
    <div>
     <input
         type="number"
         value={count}
         onChange={(e) => setCount(Number(e.target.value))}
     />
      {photos.map((photo) => (
        <div key={photo.id}>
          <h3>{photo.title}</h3>
          <img src={photo.thumbnailUrl} alt={photo.title} />
        </div>
      ))}
    </div>
  );
}

export default App;
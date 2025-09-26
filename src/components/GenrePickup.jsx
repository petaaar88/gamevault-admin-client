import { useEffect, useState } from "react"
import Genre from "./Genre"
import useFetch from "../hooks/useFetch";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";

const GenrePickup = () => {

   const {id} = useParams();
   const navigator = useNavigate();

   const {accessToken} = useAuth();
   const {fetchData, data, loading} = useFetch();
   const [selectedGenres, setSelectedGenres] = useState([]);
   const [disableAction, setDisableAction] = useState(false); 

    useEffect(()=>{
        fetchData(import.meta.env.VITE_API_URL + 'games/genres',{
            headers:{
                'Authorization':`Bearer ${accessToken}`
            }
        })
    },[]);

const handleClick = async () => {
    
    setDisableAction(true);

    try {
        // Dodaj više debugovanja
        for (let i = 0; i < selectedGenres.length; i++) {
            const selectedGenre = selectedGenres[i];
            const url = `${import.meta.env.VITE_API_URL}games/${id}/genres/${selectedGenre.id}`;
            
            
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Authorization': `Bearer ${accessToken}`,
                    'Content-Type': 'application/json'
                }
            });


            if (!response.ok) {
                const errorText = await response.text();
                console.error(`Greška za žanr ${selectedGenre.id}:`, errorText);
                throw new Error(`Neuspešan zahtev za žanr ID ${selectedGenre.id}: ${response.status}`);
            }

            try {
                await response.text(); 
            } catch (parseError) {
                console.log("Ignorisano parsiranje praznog response-a");
            }

        }

        navigator("/");
        setTimeout(() => {
            navigator(`/game-details/${id}`);
        }, 100);


    } catch (err) {
        console.error("Greška u handleClick:", err);
        console.error("Error stack:", err.stack);
        setDisableAction(false);
    }
};

  return (
    <>
        <div className="flex gap-5">
            {data?.map(genre => <Genre key={genre.id} setGenre={setSelectedGenres} genre={genre}/>)}
        </div>
        {selectedGenres.length > 0 && (
            <button 
                disabled={disableAction} 
                onClick={handleClick} 
                className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer disabled:bg-blue-400"
            >
                {disableAction ? "Loading..." : "Add Genres"}
            </button>
        )}
    </>
  )
}

export default GenrePickup
import { useEffect } from "react";
import useFetch from "../hooks/useFetch";
import Game from "./Game";
import { useAuth } from "../context/AuthContext";

const AllGames = () => {
    const {fetchData, data, loading, error, response } = useFetch();
    const {accessToken} = useAuth();
    
    useEffect(()=>{
        fetchData(import.meta.env.VITE_API_URL + "games/unpublished?page=1&limit=25",{
          headers: {
            'Authorization': `Bearer ${accessToken}`, 
            'Content-Type': 'application/json' 
          }
        });

    }, []);
  return (
    <div className="grid grid-cols-3 gap-4 my-3">
        {loading && <p>Loading...</p>}
        {data && data.resoult.map(game =>
            <Game key={game.id} game={game}/>
        )}
        {data?.resoult.length == 0 && <p className="text-xl text-gray-400">No Games</p>}
        {error && <p>{JSON.stringify(response)}</p>}
    </div>
  )
}

export default AllGames
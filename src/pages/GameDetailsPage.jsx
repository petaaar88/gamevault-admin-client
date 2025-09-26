import { useEffect } from "react"
import GameActions from "../components/GameActions"
import GameDetails from "../components/GameDetails"
import Genres from "../components/Genres"
import SystemRequirements from "../components/SystemRequirements"
import useFetch from "../hooks/useFetch"
import { useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import Images from "../components/Images"

const GameDetailsPage = () => {

    const {id} = useParams();

    const {fetchData, loading, data} = useFetch();
    const {accessToken} = useAuth();

    useEffect(()=>{
        fetchData(import.meta.env.VITE_API_URL + `games/unpublished/${id}`,{
            headers:{
                'Authorization':`Bearer ${accessToken}`
            }
        })
    },[]);

  return (
    <>
        <h1 className="text-4xl">Game Details</h1>
        {loading && <p>Loading...</p>}
        {
            !loading &&
            <>
                <GameDetails title={data?.title} developer={data?.developer} description={data?.description}/>
                <Genres genres={data?.genres} />
                <SystemRequirements systemRequirements={data?.systemRequirements}/>
                <Images/>
                <GameActions/>
            </>
        }
    </>
  )
}

export default GameDetailsPage
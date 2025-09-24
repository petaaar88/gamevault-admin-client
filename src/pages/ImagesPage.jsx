import { useParams } from "react-router-dom";
import Images from "../components/Images";
import { useGame } from "../context/GameContext";
import { useEffect } from "react";

const ImagesPage = () => {
  const {id} = useParams();
  const {game} = useGame();


  return (
    <>
        <h1 className="text-3xl mb-10">Images for <span className="font-medium underline">{game?.title}</span> by <span className="font-medium">{game?.developer}</span></h1>
        <Images gameId={id}/>
    </>
  )
}

export default ImagesPage
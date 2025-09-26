import { useNavigate } from "react-router-dom";
import DevIcon from "../assets/developerIcon.png";
import { useGame } from "../context/GameContext";
import NoImage from "../assets/image_not_available.png";

const Game = ({game}) => {

   const navigator = useNavigate();
   const {setGame} = useGame();

    const handleClick = () =>{
        setGame({id: game.id, title: game.title, developer: game.developer});
        navigator(`/add-images/${game.id}`)
    }

  return (
    <div className="bg-custom-light-blue outline-2 outline-transparent hover:outline-success cursor-pointer" onClick={handleClick}>
      <div className={game.imageUrl ? "" : "bg-white"}>
        <img src={game.imageUrl ? game.imageUrl : NoImage} className="w-full h-70" alt="Game Image" />

      </div>
        <div className="p-3">
            <p className="text-xl font-bold">{game.title}</p>
            <div className="flex gap-2 items-center mt-2">
                <img src={DevIcon} className={"w-7"} alt="" />
                <p>{game.developer}</p>
            </div>
        </div>
    </div>
  )
}

export default Game
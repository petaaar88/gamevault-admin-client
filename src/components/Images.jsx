import GAME_IMAGE_TYPE from "../types/gameImageType"
import ImageContainer from "./ImageContainer"

const Images = (gameId) => {
  return (
    <>
      {Object.keys(GAME_IMAGE_TYPE).map(key => (
        <ImageContainer 
          key={key}   
          gameId={gameId}
          title={String(key).replace('_',' ')} 
          value={GAME_IMAGE_TYPE[key]}  
        />
      ))}
    </>
  )
}

export default Images

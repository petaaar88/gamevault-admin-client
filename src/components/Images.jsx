import GAME_IMAGE_TYPE from "../types/gameImageType"
import ImageContainer from "./ImageContainer"

const Images = () => {
  return (
    <>
      <h2 className="text-3xl mb-7">Images</h2>
      {Object.keys(GAME_IMAGE_TYPE).map(key => (
        <ImageContainer 
          key={key}   
          title={String(key).replace('_',' ')} 
          value={GAME_IMAGE_TYPE[key]}  
        />
      ))}
    </>
  )
}

export default Images

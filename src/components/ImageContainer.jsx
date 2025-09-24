import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch"
import GAME_IMAGE_TYPE from "../types/gameImageType";
import FileUploader from "./FileUploader";

const ImageContainer = ({title, value, gameId}) => {
  const { fetchData, data} = useFetch();
  const [imageData, setImageData] = useState();

  useEffect(()=>{
    fetchData(import.meta.env.VITE_API_URL + `games/${gameId.gameId}/images?type=${value}`);
  }, []);


  return (
    <div className="mt-5">
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <div className="flex gap-5 items-center mb-10">
        {data?.map((image, index) => <img src={image.url} key={index} className={"w-100" + value != GAME_IMAGE_TYPE.Icon ?" h-50" : "h-60"}/>)}
      </div>
        <FileUploader accepts={".png, .jpg, .jpeg"} setNewData={setImageData} itemName={title +" image"}/>
        {imageData?.file && <button className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer">Upload</button>}
    </div>
  )
}

export default ImageContainer
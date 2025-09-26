import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch"
import GAME_IMAGE_TYPE from "../types/gameImageType";
import FileUploader from "./FileUploader";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ImageContainer = ({title, value}) => {
  const { fetchData, data} = useFetch();
  const navigator = useNavigate();
  const [imageData, setImageData] = useState();
  const {id} = useParams();
  const {accessToken} = useAuth();
  const [disabled, setDisabled] = useState(false);


  useEffect(()=>{
    fetchData(import.meta.env.VITE_API_URL + `games/${id}/images?type=${value}`,{
      headers:{
        'Authorization':`Bearer ${accessToken}`
      }
    });
  }, []);

  const handleUpload = async() =>{
    const formData = new FormData();
    formData.append("type",value);
    formData.append("image",imageData.file);
    try{
      const respone = await fetch(import.meta.env.VITE_API_URL + `games/${id}/image`,{
        method: "POST",
        headers:{
          "Authorization":`Bearer ${accessToken}`
        },
        body: formData
      });
    

      if(respone.ok){
        navigator("/");
        setTimeout(() => {
         navigator(`/game-details/${id}`);
        }, 100);
      }

    }
    catch(error){

    }
    
  }
  
  return (
    <div className="mt-5">
      <h3 className="text-2xl font-semibold ">{title}</h3>
      <div className="flex gap-5 items-center mb-4">
        {data?.map((image, index) => <img src={image.url} key={index} className={"w-100" + value != GAME_IMAGE_TYPE.Icon ?" h-50" : "h-60"}/>)}
      </div>
      {((value === GAME_IMAGE_TYPE.Catalog && data?.length == 0) || (value === GAME_IMAGE_TYPE.Icon && data?.length == 0) || (value === GAME_IMAGE_TYPE.Library && data?.length == 0) || (value === GAME_IMAGE_TYPE.Product_Page)) && 
        <div>

          <FileUploader accepts={".png, .jpg, .jpeg"} setNewData={setImageData} itemName={title +" image"}/>
          {imageData?.file && <button disabled={disabled} onClick={handleUpload} className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer">{disabled ?"Uploading..." :"Upload"}</button>}
        </div> 
      }
      </div>
  )
}

export default ImageContainer
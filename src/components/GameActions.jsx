import { useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext";
import { Alert, Snackbar } from "@mui/material";
import { useState } from "react";

const GameActions = () => {

  const {id} = useParams();
  const navigate =  useNavigate();
  const {accessToken} = useAuth();

  const [errorMessage, setErrorMessage] = useState(null);
  const [open, setOpen] = useState(false);

  const handleClose = () =>{
      setOpen(false);
  }

  const handleDelete = async() =>{
    try{
      const response = await fetch(import.meta.env.VITE_API_URL + `games/unpublished/${id}/delete`,{
        method:"DELETE",
        headers:{
          'Authorization':`Bearer ${accessToken}`
        }
      });

      navigate("/")
    }
    catch(error){

    }
  }

    const handlePublishing = async() =>{
    try{
      const response = await fetch(import.meta.env.VITE_API_URL + `games/publish/${id}`,{
        method:"POST",
        headers:{
          'Authorization':`Bearer ${accessToken}`
        }
      });

      if(response.status === 409){
        const responseData = await response.json();
        
        setErrorMessage(responseData.message);
        setOpen(true);
      }


      navigate("/")
      
    }
    catch(error){

    }
  }


  return (
    <>
    <div></div>
    <hr className="mt-12" />
    <div className="flex justify-between">
      
      <button onClick={handlePublishing} className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer disabled:bg-blue-400">Publish Game</button>
      <button onClick={handleDelete} className="bg-error py-2 px-3 rounded-lg mt-5 hover:bg-red-600 cursor-pointer disabled:bg-red-400">Delete Game</button>
      <Snackbar 
        open={open} 
        autoHideDuration={3000} 
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={handleClose} severity="error" sx={{ width: "100%", background:"var(--color-error)", color:"white", "& .MuiAlert-icon": { color: "white" } }}>
            {errorMessage}
        </Alert>
      </Snackbar>
    </div>
    <br />
    <br />

    </>
  )
}

export default GameActions
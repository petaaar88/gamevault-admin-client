import { useState } from "react"
import FileUploader from "./FileUploader";
import { Alert, Snackbar } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const GameForm = () => {

    const navigator =  useNavigate();
    const [data, setData] = useState({
        title: "",
        description: "",
        developer: "",
        releaseDate: "",
        file:null
    });
    const [loading, setLoading] = useState(false);
    const {accessToken} = useAuth();

    const [errorMessage, setErrorMessage] = useState(null);
    const [open, setOpen] = useState(false);

    const handleClose = () =>{
        setOpen(false);
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();

        if ( data.title.trim() === "" || data.description.trim() === "" || data.developer.trim() === "" || data.releaseDate.trim() === "" || data.file == null) {
            setErrorMessage("Invalid Data!");
            setOpen(true);
            return;
        }
        
        setLoading(true);

        try{

            const formData = new FormData();
            formData.append("title", data.title);
            formData.append("description", data.description);
            formData.append("developer", data.developer);
            formData.append("releaseDate", data.releaseDate);
            formData.append("gameFiles", data.file); 

            const response = await fetch(import.meta.env.VITE_API_URL + 'games',{
                method:"POST",
                headers:{
                    'Authorization':`Bearer ${accessToken}`,
                },
                body: formData
            });

            if(response.ok){
                navigator("/")
                
            }
        }
        catch(error){
            setErrorMessage(error);
            setOpen(true);
        }

        setLoading(false);
        
    }

  return (
    <form onSubmit={handleSubmit} className="my-5">
        <div className="mb-4">
            <label className="block mb-1 text-xl">Title</label>
            <input type="text" value={data.title} maxLength={20} onChange={(e)=> setData(prev => ({...prev, title:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Developer</label>
            <input type="text" value={data.developer} maxLength={30} onChange={(e)=> setData(prev => ({...prev, developer:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Description</label>
            <textarea type="text" value={data.description} onChange={(e)=> setData(prev => ({...prev, description:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Release Date</label>
            <input type="date" value={data.releaseDate} onChange={(e)=> setData(prev => ({...prev, releaseDate:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200 cursor-pointer" required />
        </div>
        <div className="mb-4 w-200">
            <FileUploader accepts={".zip, .rar"} setNewData={setData} itemName={"game compresed files"} maxFileSize={1024*1024 * 3000}/>
        </div>
        <button type="submit" disabled={loading} className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer disabled:bg-blue-400">{loading ? "Uploading..." :"Add Game"}</button>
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
    </form>
  )
}

export default GameForm
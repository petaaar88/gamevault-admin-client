import { useState } from "react"
import FileUploader from "./FileUploader";
import { Alert, Snackbar } from "@mui/material";

const GameForm = () => {
    const [data, setData] = useState({
        title: "",
        description: "",
        developer: "",
        releaseDate: "",
        file:null
    });

    const [errorMessage, setErrorMessage] = useState(null);
    const [open, setOpen] = useState(false);

    const handleClose = () =>{
        setOpen(false);
    }

    const handleSubmit = (e) =>{
        e.preventDefault();

        if ( data.title.trim() === "" || data.description.trim() === "" || data.developer.trim() === "" || data.releaseDate.trim() === "" || data.file == null) {
            setErrorMessage("Invalid Data!");
            setOpen(true);
            return;
        }
                
        console.log(data);
        
    }

  return (
    <form onSubmit={handleSubmit} className="my-5">
        <div className="mb-4">
            <label className="block mb-1 text-xl">Title</label>
            <input type="text" maxLength={20} onChange={(e)=> setData(prev => ({...prev, title:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Developer</label>
            <input type="text" maxLength={30} onChange={(e)=> setData(prev => ({...prev, developer:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Description</label>
            <textarea type="text" onChange={(e)=> setData(prev => ({...prev, description:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Release Date</label>
            <input type="date" onChange={(e)=> setData(prev => ({...prev, description:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200 cursor-pointer" required />
        </div>
        <div className="mb-4 w-200">
            <FileUploader accepts={".zip, .rar"} setNewData={setData} itemName={"game compresed files"} maxFileSize={1024*1024 * 3000}/>
        </div>
        <button type="submit" className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer">Add Game</button>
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
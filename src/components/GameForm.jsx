import { useState } from "react"
import FileUploader from "./FileUploader";

const GameForm = () => {
    const [data, setData] = useState({
        title: "",
        description: "",
        developer: "",
        downloadUrl: "",
        releaseDate: "",
        file:null
    });

    const handleSubmit = (e) =>{
        e.preventDefault();

        console.log(data);
        
    }

  return (
    <form onSubmit={handleSubmit} className="my-5">
        <div className="mb-4">
            <label className="block mb-1 text-xl">Title</label>
            <input type="text" onChange={(e)=> setData(prev => ({...prev, title:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
        </div>
        <div className="mb-4">
            <label className="block mb-1 text-xl">Developer</label>
            <input type="text" onChange={(e)=> setData(prev => ({...prev, developer:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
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
    </form>
  )
}

export default GameForm
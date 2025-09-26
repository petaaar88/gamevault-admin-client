import { useState } from "react"
import { useAuth } from "../context/AuthContext";
import { Alert, Snackbar } from "@mui/material";

const SystemRequirementsForm = () => {
    const[data, setData] = useState({
        cpu: "",
        gpu: "",
        ram:null,
        expectedStorage:null,
        storage:null,
        operatingSystem:""
    });

    const [loading, setLoading] = useState(false);
    const {accessToken} = useAuth();

    const [errorMessage, setErrorMessage] = useState(null);
    const [open, setOpen] = useState(false);

    const handleClose = () =>{
        setOpen(false);
    }

    const handleOnSubmit = (e) =>{
        e.preventDefault();

        if (!data.cpu.trim() || !data.gpu.trim() || !data.operatingSystem.trim()) {
            setErrorMessage("Invalid Data");
            setOpen(true);
            return;
        }

        if (data.ram === 0 || data.expectedStorage === 0 || data.storage === 0) {
            setOpen(true);
            setErrorMessage("Invalid Data");
            return;
        }

    }

  return (
    <div className="mt-5">

        <h2 className="text-2xl mb-2">System Requirements</h2>
        <form onSubmit={handleOnSubmit}>
            <div className="mb-4">
                <label className="block mb-1 text-xl">CPU</label>
                <input type="text" value={data.cpu} maxLength={20} onChange={(e)=> setData(prev => ({...prev, cpu:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <div className="mb-4">
                <label className="block mb-1 text-xl">GPU</label>
                <input type="text" value={data.gpu} maxLength={20} onChange={(e)=> setData(prev => ({...prev, gpu:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <div className="mb-4">
                <label className="block mb-1 text-xl">RAM</label>
                <input type="number" value={data.ram} min={2} onChange={(e)=> setData(prev => ({...prev, ram:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <div className="mb-4">
                <label className="block mb-1 text-xl">Expected Storage</label>
                <input type="number" value={data.expectedStorage} min={2} onChange={(e)=> setData(prev => ({...prev, expectedStorage:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <div className="mb-4">
                <label className="block mb-1 text-xl">Storage</label>
                <input type="number" value={data.storage} min={2} onChange={(e)=> setData(prev => ({...prev, storage:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <div className="mb-4">
                <label className="block mb-1 text-xl">Operating System</label>
                <input type="text" value={data.operatingSystem} maxLength={20} onChange={(e)=> setData(prev => ({...prev, operatingSystem:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-1 border-custom-light-blue outline-0 w-200" required />
            </div>
            <button type="submit" disabled={loading} className="bg-success py-2 px-3 rounded-lg mt-5 hover:bg-blue-600 cursor-pointer disabled:bg-blue-400">{loading ? "Uploading..." :"Add System Reqirements"}</button>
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
    </div>
  )
}

export default SystemRequirementsForm


    // "cpu":"Intel",
    // "gpu":"RAdeo",
    // "ram":12,
    // "expectedStorage":123,
    // "storage":12,
    // "operatingSystem":"Windows 11"
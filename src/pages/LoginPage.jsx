import { useState } from "react"
import HideIcon from "../assets/hideIcon.png";
import ShowIcon from "../assets/showIcon.png";
import { Alert, Snackbar } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {

    const navigator = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [open, setOpen] = useState(false);
    const {handleLogin} = useAuth();
    const [credentials, setCredentials] = useState({
        username: "",
        password:""
    });

    const [errorMessage, setErrorMessage] = useState(null);


    const handleClose = () =>{
        setOpen(false);
    }


    const handleOnSubmit = async(e) =>{
        e.preventDefault();

        

        if(credentials.username.trim() == 0 && credentials.password.trim() == 0){
            setOpen(true);
            setErrorMessage("Invalid Data");
            return;
        }   

        const success = await handleLogin(credentials);
          
          if(!success){
            setOpen(true);
            setErrorMessage("Invalid Data");
            return;
          }
        

        setCredentials({
            username:"",
            password:""
        });

        navigator("/games",{replace:true});
    }

  return (
    <div className="h-full flex justify-center items-center shadow-2xl">
        <div className="bg-custom-light-blue p-13">
            <h1 className="text-3xl font-bold">GameVault</h1>
            <form className="mt-5" onSubmit={handleOnSubmit}>
                <div className="mb-4">
                    <label className="block mb-1 text-xl">Username</label>
                    <input type="text" value={credentials.username} maxLength={20} onChange={(e)=> setCredentials(prev => ({...prev, username:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-2 border-custom-light-blue outline-0 w-200" required />
                </div>
                <div className="mb-4">
                    <label className="block mb-1 text-xl">Password</label>
                    <div className="relative">
                        <input maxLength={20} value={credentials.password} type={showPassword ? "text": "password"} onChange={(e)=> setCredentials(prev => ({...prev, password:e.target.value}))} className="bg-custom-dark-blue border-2 rounded-lg px-5 py-2 border-custom-light-blue outline-0 w-200" required />
                        <button type="button"  onClick={()=> setShowPassword(!showPassword)} className="absolute right-4 top-1.5 cursor-pointer"><img src={showPassword ? ShowIcon: HideIcon} className="h-8" /></button>
                    </div>
                </div>
                 <button type="submit" className="bg-success py-2 px-3 rounded-lg hover:bg-blue-600 cursor-pointer">Sign In</button>
            </form>
        </div>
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
  )
}

export default LoginPage
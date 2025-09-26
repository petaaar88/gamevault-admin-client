import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingPage from "../pages/LoadingPage";

const ProtectedRoute = ({ children }) => {
  const { accessToken, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    
    if (!accessToken) {
      navigate("/login", { replace: true });
    }
  }, [accessToken, navigate]);

  if (loading) {
    return <LoadingPage/>; 
  }

  return accessToken ? children : <LoadingPage/>;
};

export default ProtectedRoute;
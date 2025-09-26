import { jwtDecode } from 'jwt-decode';
import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(null);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);


  const handleLogin = async (credentials) => {
    setIsError(false);
    setLoading(true);

    if (!credentials.username || !credentials.password) {
      setIsError(true);
      setLoading(false);
      return false;
    }
    credentials.username = credentials.username.trim();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(credentials)
      });


      if (!response.ok) {
        setIsError(true);
        return false;
      }

      const data = await response.json();

      if(data.role != "ADMIN"){
        setIsError(true);
        setLoading(false);
        return;
      }

      setUser({id:data.id, username:data.username});

      setAccessToken(data.token);

      setLoading(false);
      return true;
      
    } catch (error) {
      console.error("Login error:", error);
      setIsError(true);
      setLoading(false);
      return false;
    }

  };

  const handleLogout = async() =>{

    try{
      const response = await fetch(import.meta.env.VITE_API_URL + `logout/${user.id}`, {
        method: "DELETE",
        credentials: "include",
        headers:{
          "Authorization":`Bearer ${accessToken}`
        }
      });

      if(!response.ok)
        return false;

      setAccessToken(null);
      setUser(null);

      return true;
    }
    catch(error){
      return false;
    }


  }

  return (
      <AuthContext.Provider value={{ accessToken, isError, handleLogin, loading, user, handleLogout }}>
        {children}
      </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

import { useState } from "react";


const useFetch = () =>{

    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    const fetchData = async(url, header = {}) =>{

        setLoading(true);
        setData(null);
        setError(null);
        setResponse(null);

        try{
            const res = await fetch(url,header);
            setResponse(res);

            if(res.ok){
                const resData = await res.json();
                setData(resData);

            }
            else{
                setError("Error");
            }
        }
        catch(error){
            console.error(error);
            setError(error);
        }
        finally{
            setLoading(false);
        }
    }
    
    return {fetchData, data, loading, error, response};


}

export default useFetch;
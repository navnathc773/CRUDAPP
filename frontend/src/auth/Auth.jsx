import { createContext, useEffect, useState } from "react"
import { useContext } from "react";

const AuthContext=createContext();

export const Authprovider=({children})=>{
    const [token,setToken]=useState(localStorage.getItem("token"));
    const[user,setuser]=useState("");
    const storeToken=(serverToken)=>{
        setToken(serverToken);
        localStorage.setItem("token",serverToken);
    }

    const logOutUser=()=>{
        setToken(null);
        localStorage.removeItem("token");
    }
    let isLoggedIn=!!token;
    console.log(isLoggedIn);

    // const logOutUser=()=>{
    //     setToken(null);
    //     localStorage.removeItem("token");
    // }

    const userAuthentication=async()=>{
        try{
            const response=await fetch("http://localhost:3000/api/fetchone/user",{
                method:"GET",
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });

            if(response.ok){
                const data=await response.json();
                console.log('user data',data);
                setuser(data);
            }
        }
        catch(error){
            console.log(error);
        }
    }
    useEffect(()=>{
        userAuthentication();
    },[]);

    return(
    <AuthContext.Provider value={{storeToken,logOutUser,isLoggedIn,user}}>
        {children}
    </AuthContext.Provider>
    )



}

export const useAuth=()=>{
    const logo=useContext(AuthContext);

    if(!logo){
        throw new Error("useAuth used outside of the navbar");
    }
    return logo;
}


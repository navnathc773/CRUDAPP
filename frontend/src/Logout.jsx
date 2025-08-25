import { Navigate } from "react-router-dom";
import { useAuth } from "./auth/Auth.jsx";
import { useEffect } from "react";
export const Logout=()=>{
    const {logOutUser}=useAuth();

    useEffect(()=>{logOutUser()},[logOutUser]);

    return <Navigate to="/" />
}
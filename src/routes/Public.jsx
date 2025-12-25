import { useContext } from "react";
import { AuthContext } from "../contexts/Auth.Context";
import { Navigate } from "react-router-dom";

export default function PublicRoute({children}){

    const {user} = useContext(AuthContext)

    if(user){
        return <Navigate to="/" />
    }

    return children
}
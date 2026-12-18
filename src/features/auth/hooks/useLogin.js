import { useMutation } from "@tanstack/react-query";
import {login} from  "../services/authService"
import useAuthStore from "../../../core/stores/authStores";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const useLogin=()=>{
    const navigate=useNavigate()
    const loginStore=useAuthStore((state)=>state.login)
    return useMutation({
        mutationFn: ({email, password})=> login(email,password),
        onSuccess:(data)=>{
            loginStore(data.user, data.token)
            toast.success(
                "Connexion réussi !")
                navigate("/dashboard")
        },
        onError:(error)=>{
            toast.error(
                error.response?.data?.message || 
                  error.response.data?.error?.message ||
                "Echec de la connexion"
            )
        }
    })
}
import api from '../../../core/api/axios'
import { AUTH_ENDPOINTS } from '../constants/endpoints';


export const login=async (email, password ) =>{
    try {
     const response= await
    api.post(AUTH_ENDPOINTS.LOGIN, {email, password})
    return response.data
    }
     catch (error) {
    console.log("Erreue lors de la connexion:", error);
    throw error
    
    }
}

export const getCurrentUser=async()=>{
    try {
        const response=await api.get(AUTH_ENDPOINTS.ME)
        return response.data
    } catch (error) {
        console.log("Erreur lors de la récupération de l'utilisateur", error);
        throw error

        
    }
}
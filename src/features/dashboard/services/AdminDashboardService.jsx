import api from "../../../core/api/axios"
import { AUTH_ENDPOINTS } from "../contentes/endpointe"


export const getDashboard=async()=>{
    const response=await api.get(AUTH_ENDPOINTS.DASHBOARD)
    return response.data.data
}

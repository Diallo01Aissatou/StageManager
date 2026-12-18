
import api from '../../../core/api/axios'
import { STAGIAIRE_ENDPOINTS } from '../contentes/endpoints'
export  async function getStagiaires() {
    const response=await api.get(STAGIAIRE_ENDPOINTS.LISTE)
  return   response.data.data
  
}


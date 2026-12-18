import api from "../../../core/api/axios";
import { STAGIAIRE_ENDPOINTS } from "../contentes/endpoints";


export default async function DeleteStagiaire(id) {
    const response=await api.delete(
        STAGIAIRE_ENDPOINTS.DELETE(id)
    )
  return response.data.data
}

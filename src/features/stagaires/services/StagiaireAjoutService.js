import api from "../../../core/api/axios"
import { STAGIAIRE_ENDPOINTS } from "../contentes/endpoints"

export default async function CreateStagiaire (data) {
    const response= await api.post(
        STAGIAIRE_ENDPOINTS.CREATE,
        data
    )
  return response.data.data
}

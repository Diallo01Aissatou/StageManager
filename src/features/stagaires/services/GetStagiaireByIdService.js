import api from "../../../core/api/axios";
import { STAGIAIRE_ENDPOINTS } from "../contentes/endpoints";

export async function getStagiaireById(id) {
  const response = await api.get(STAGIAIRE_ENDPOINTS.DETAIL(id));

  return response.data.data;
}
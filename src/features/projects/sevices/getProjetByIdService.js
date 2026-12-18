import api from "../../../core/api/axios";
import { PROJET_ENDPOINTS } from "../contentes/endpoints";

export default async function getProjetByIdService(id) {
  const response = await api.get(PROJET_ENDPOINTS.DETAIL(id));

  return response.data.data;
}
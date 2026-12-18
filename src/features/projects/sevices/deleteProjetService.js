import api from "../../../core/api/axios";
import { PROJET_ENDPOINTS } from "../contentes/endpoints";

export default async function deleteProjetService(id) {
  const response = await api.delete(PROJET_ENDPOINTS.DELETE(id));

  return response.data.data;
}
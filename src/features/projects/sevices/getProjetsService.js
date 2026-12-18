
import api from "../../../core/api/axios";
import { PROJET_ENDPOINTS } from "../contentes/endpoints";

export default async function getProjetsService() {
  const response = await api.get(PROJET_ENDPOINTS.LISTE);

  console.log("Projets", response.data.data)

  return response.data.data;
}

import api from "../../../core/api/axios";
import { PROJET_ENDPOINTS } from "../contentes/endpoints";

export default async function CreateProjetService(projetData) {
  const response = await api.post(
    PROJET_ENDPOINTS.CREATE,
    projetData
  );

  return response.data.data;
}
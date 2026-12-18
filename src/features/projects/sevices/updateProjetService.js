import api from "../../../core/api/axios";
import { PROJET_ENDPOINTS } from "../contentes/endpoints";

export default async function updateProjetService({ id, projetData }) {
  const response = await api.put(
    PROJET_ENDPOINTS.UPDATE(id),
    projetData
  );

  return response.data.data;
}
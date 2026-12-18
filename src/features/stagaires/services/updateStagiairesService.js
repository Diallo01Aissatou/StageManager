
import api from "../../../core/api/axios";
import { STAGIAIRE_ENDPOINTS } from "../contentes/endpoints";

export default async function UpdateStagiaire(id, data) {
  const response = await api.put(
    STAGIAIRE_ENDPOINTS.UPDATE(id),
    data
  );



  return response.data.data;
}

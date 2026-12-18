
import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function soumettreTache({ id, data }) {
  const response = await api.post(
    TASK_ENDPOINTS.SOUMISSION(id),
    data
  );

  return response.data.data;
}

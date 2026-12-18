import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function validerTache({ id, data }) {
  const response = await api.post(
    TASK_ENDPOINTS.VALIDATION(id),
    data
  );

  return response.data.data;
}



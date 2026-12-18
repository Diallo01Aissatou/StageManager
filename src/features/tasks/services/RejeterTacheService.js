import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function rejeterTache({ id, motif }) {
  const response = await api.post(
    TASK_ENDPOINTS.REJET(id),
    { motif }
  );

  return response.data.data;
}
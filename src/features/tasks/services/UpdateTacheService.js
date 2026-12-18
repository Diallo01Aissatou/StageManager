import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function updateTache({ id, data }) {
  const response = await api.put(TASK_ENDPOINTS.UPDATE(id), data);

  return response.data.data;
}
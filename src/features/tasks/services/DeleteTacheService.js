import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function deleteTache(id) {
  const response = await api.delete(TASK_ENDPOINTS.DELETE(id));

  return response.data.data;
}
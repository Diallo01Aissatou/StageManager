import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function getTacheById(id) {
  const response = await api.get(TASK_ENDPOINTS.DETAIL(id));

  return response.data.data;
}
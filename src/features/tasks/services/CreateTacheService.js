import api from "../../../core/api/axios"
import { TASK_ENDPOINTS } from '../contentes/endpointes'

export async function createTache(data) {
  const response = await api.post(TASK_ENDPOINTS.CREATE, data);

  return response.data.data;
}
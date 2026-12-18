
import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes"

export async function updateTacheStatus({ id, statut }) {
  const response = await api.patch(
    TASK_ENDPOINTS.UPDATE_STATUS(id),
    { statut }
  );

  return response.data.data;
}

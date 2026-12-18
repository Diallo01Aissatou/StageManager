
import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function getTaches(filtres = {}) {
  const params = Object.fromEntries(
    Object.entries(filtres).filter(([_, valeur]) => valeur !== "")
  );

  const response = await api.get(TASK_ENDPOINTS.LISTE, {
    params,
  });

  return response.data.data;
}

import api from "../../../core/api/axios";
import { TASK_ENDPOINTS } from "../contentes/endpointes";

export async function addCommentaire({ id, texte }) {
  const response = await api.post(
    TASK_ENDPOINTS.COMMENTAIRE(id),
    { texte }
  );

  return response.data.data;
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCommentaire } from "../services/AddCommentaireService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseAddCommentaire() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, texte }) => addCommentaire({ id, texte }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(data._id),
      });

      toast.success("Commentaire ajouté avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Erreur lors de l'ajout du commentaire"
      );
    },
  });
}
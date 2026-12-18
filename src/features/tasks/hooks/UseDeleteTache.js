import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTache } from "../services/DeleteTacheService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseDeleteTache() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTache,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      toast.success("Tâche supprimée avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.error?.message ||
          error.response?.data?.message ||
          "Échec de la suppression de la tâche"
      );
    },
  });
}
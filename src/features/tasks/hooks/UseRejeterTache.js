import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rejeterTache } from "../services/RejeterTacheService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseRejeterTache() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, motif }) => rejeterTache({ id, motif }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(data._id),
      });

      toast.success("Soumission rejetée avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Erreur lors du rejet de la soumission"
      );
    },
  });
}
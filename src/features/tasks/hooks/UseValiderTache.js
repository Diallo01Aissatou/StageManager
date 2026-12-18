import { useMutation, useQueryClient } from "@tanstack/react-query";
import { validerTache } from "../services/ValiderTacheService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseValiderTache() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => validerTache({ id, data }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(data._id),
      });

      toast.success("Travail validé avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Erreur lors de la validation du travail"
      );
    },
  });
}
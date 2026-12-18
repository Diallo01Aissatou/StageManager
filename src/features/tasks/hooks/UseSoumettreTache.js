import { useMutation, useQueryClient } from "@tanstack/react-query";
import { soumettreTache } from "../services/SoumettreTacheService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseSoumettreTache() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => soumettreTache({ id, data }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: tasksKeys.all });
      queryClient.invalidateQueries({
        queryKey: tasksKeys.detail(data._id),
      });

      toast.success("Travail soumis pour validation avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ||
          "Erreur lors de la soumission du travail"
      );
    },
  });
}
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createTache } from "../services/CreateTacheService";
import { tasksKeys } from "../querys/keys";

export default function UseCreateTache() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTache,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      toast.success("Tâche créée avec succès");
    },

    onError: (error) => {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error?.message ||
        "Erreur lors de la création de la tâche.";

      toast.error(message);
    },
  });
}
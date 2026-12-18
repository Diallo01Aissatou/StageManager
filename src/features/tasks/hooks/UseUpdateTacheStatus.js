import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTacheStatus } from "../services/UpdateTacheStatusService";
import { tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseUpdateTacheStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTacheStatus,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      toast.success("Statut de la tâche modifié avec succès");
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.error?.message ||
          error.response?.data?.message ||
          "Impossible de modifier le statut de la tâche"
      );
    },
  });
}
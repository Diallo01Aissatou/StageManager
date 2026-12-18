import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { updateTache } from "../services/UpdateTacheService";
import {  tasksKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function UseUpdateTache() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTache,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: tasksKeys.all,
      });

      toast.success("Tâche modifiée avec succès");
      navigate("/taches");
    },

    onError: (error) => {
      const responseData = error.response?.data;
      const details = responseData?.error?.details;

      const detailMessage =
        details && typeof details === "object"
          ? Object.values(details).flat().filter(Boolean).join(", ")
          : undefined;

      toast.error(
        detailMessage ||
          responseData?.error?.message ||
          responseData?.message ||
          "Échec de la modification de la tâche"
      );
    },
  });
}
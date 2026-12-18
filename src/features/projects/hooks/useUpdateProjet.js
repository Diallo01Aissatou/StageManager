
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import updateProjetService from "../sevices/updateProjetService";
import { projetsKeys } from "../querys/keys";
import { toast } from "react-toastify";

export default function useUpdateProjet() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProjetService,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projetsKeys.all,
      });

      toast.success("Projet modifié avec succès");
      navigate("/projets");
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
          "Échec de la modification du projet"
      );
    },
  });
}

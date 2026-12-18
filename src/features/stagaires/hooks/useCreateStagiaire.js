import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import CreateStagiaire from "../services/StagiaireAjoutService";
import { stagiairesKeys } from "../queries/keys";
import { toast } from "react-toastify";

export default function useCreateStagiaire() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CreateStagiaire,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: stagiairesKeys.all,
      });

      Toast.apply("Stagiaire ajouté avec succès");
      navigate("/stagiaires");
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
          "Échec de l'ajout du stagiaire"
      );
    },
  });
}

import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import UpdateStagiaire from "../services/updateStagiairesService";

import { toast } from "react-toastify";

export default function useUpdateStagiaire() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, data }) => UpdateStagiaire(id, data),

    onSuccess: () => {
      toast.success("Stagiaire modifié avec succès");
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
          "Échec de la modification du stagiaire",
      );
    },
  });
}

import { useMutation, useQueryClient } from "@tanstack/react-query";
import deleteProjetService from "../sevices/deleteProjetService";
import { projetsKeys } from "../querys/keys";

export default function useDeleteProjet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProjetService,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projetsKeys.all,
      });
    },
  });
}
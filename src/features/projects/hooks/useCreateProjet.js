import { useMutation, useQueryClient } from "@tanstack/react-query";
import CreateProjetService from "../sevices/createProjetService";
import { projetsKeys } from "../querys/keys";

export default function useCreateProjet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CreateProjetService,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: projetsKeys.all,
      });
    },
  });
}
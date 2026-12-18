import { useQuery } from "@tanstack/react-query";
import { getStagiaireById } from "../services/GetStagiaireByIdService";
import { stagiairesKeys } from "../queries/keys";
export default function UseGetStagiaireById(id) {
  return useQuery({
   queryKey: stagiairesKeys.detail(id),
    queryFn: () => getStagiaireById(id),
    enabled: !!id,
  });
}
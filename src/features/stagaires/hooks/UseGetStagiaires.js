import { useQuery } from "@tanstack/react-query"
import {getStagiaires} from "../services/GetStagiaireService"
import { stagiairesKeys } from "../queries/keys"

export default function UseStagiaires() {
  return useQuery ({
    queryKey: stagiairesKeys.lists(),
    queryFn: getStagiaires
  })
}

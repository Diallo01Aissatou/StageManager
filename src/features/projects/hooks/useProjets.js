
import { useQuery } from "@tanstack/react-query";
import getProjetsService from "../sevices/getProjetsService";
import { projetsKeys } from "../querys/keys";
import useAuthStore from "../../../core/stores/authStores";

export default function useProjets() {
  const role = useAuthStore((state) => state.user?.role);
  const userId = useAuthStore((state) => state.user?._id);

  return useQuery({
    queryKey: [...projetsKeys.lists(), role, userId],
    queryFn: getProjetsService,
    enabled: !!role,
  });
}

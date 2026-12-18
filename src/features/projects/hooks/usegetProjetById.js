import { useQuery } from "@tanstack/react-query";
import getProjetByIdService from "../sevices/getProjetByIdService";
import { projetsKeys } from "../querys/keys";
import useAuthStore from "../../../core/stores/authStores";

export default function useProjetById(id) {
  const role = useAuthStore((state) => state.user?.role);
  const userId = useAuthStore((state) => state.user?._id);

  return useQuery({
    queryKey: [...projetsKeys.detail(id), role, userId],
    queryFn: () => getProjetByIdService(id),
    enabled: !!id && !!role,
  });
}
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../services/AdminDashboardService"
import useAuthStore from "../../../core/stores/authStores"

export default function useDashboard() {
  const userId = useAuthStore((state) => state.user?._id)

  return useQuery({
    queryKey:["dashboard", userId],
    queryFn: getDashboard
  })
}

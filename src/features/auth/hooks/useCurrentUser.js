import { useQuery } from "@tanstack/react-query";authKeys
import { getCurrentUser } from "../services/authService";
import { authKeys } from "../queries/keys";
import useAuthStore from "../../../core/stores/authStores";

export const useCurrentUser=()=>{
    const isAutenticated = useAuthStore((state)=>state.isAuthenticated
);
return useQuery ({
queryKey: authKeys.currentUser,
queryFn: getCurrentUser,
enabled:isAutenticated
})
}

import MesTachesPage from "./MesTachesPage";
import TachesPage from "./TachesPage";
import useAuthStore from "../../../core/stores/authStores";
import { Spinner } from "../../../design-system";

export default function RoleTachesPage() {
    const user = useAuthStore((state) => state.user);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);

    if (!hasHydrated) {
      return <Spinner label="Chargement des tâches..." />;
    }

    if(user?.role==="ADMIN"){
        return  <TachesPage/>
    }
    if(user?.role==="STAGIAIRE"){
        return  <MesTachesPage/>
    }
  return null;
}

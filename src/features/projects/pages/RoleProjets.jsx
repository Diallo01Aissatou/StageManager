import MesProjetsPage from "./MesProjetsPage";
import ProjetsPage from "./ProjetsPage";
import useAuthStore from "../../../core/stores/authStores";
import { Spinner } from "../../../design-system";

export default function RoleProjets() {
    const user = useAuthStore((state) => state.user);
    const hasHydrated = useAuthStore((state) => state.hasHydrated);

    if (!hasHydrated) {
      return <Spinner label="Chargement des projets..." />;
    }

    if(user?.role==="ADMIN"){
        return  <ProjetsPage/>
    }
    if(user?.role==="STAGIAIRE"){
        return  <MesProjetsPage/>
    }
  return null;
}

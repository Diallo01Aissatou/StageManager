import useAuthStore from "../../../core/stores/authStores"
import AdminDashboard from "./AdminDashboard"
import StagiaireDashboard from "./StagiaireDashboard"

export default function RolesDashboard() {
    const {user}=useAuthStore()
    if(user?.role==="ADMIN"){
        return  <AdminDashboard/>
    }
    if(user?.role==="STAGIAIRE"){
        return  <StagiaireDashboard/>
    }
  return null;
}


import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidbar";
import useAuthStore from "../../core/stores/authStores";
import Header from "../components/Heaser";

export default function Layout() {
  const { user, logout } = useAuthStore();

  return (
    <div className="flex min-h-screen bg-page text-txt">
      <Sidebar user={user} logout={logout} />

      <main className="ml-64 min-w-0 flex-1 flex-col flex text-txt">
        <Header/>
      <div className="min-h-screen flex flex-1 mt-16 bg-page w-full">
        <div className="p-4 w-full">
          <Outlet />
        </div>
      </div>
      </main>
    </div>
  );
}

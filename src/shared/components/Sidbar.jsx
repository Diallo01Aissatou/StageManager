import { NavLink } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";
import Navigation from "./nav";

const styleLien = ({ isActive }) =>
  `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-blue-600 text-white"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;

export default function Sidebar({ user, logout }) {
  const role = user?.role || "Administrateur";

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 shrink-0 flex-col border-r-2 border-slate-600 bg-slate-900 font-sans text-white">

      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-slate-700 px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
          <FaGraduationCap size={18} />
        </div>

        <span className="text-lg font-semibold">
          StageManager
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6">
        <p className="mb-4 px-3 text-xs font-medium uppercase tracking-wider text-slate-400">
          Espace {role}
        </p>

        <div className="flex flex-col gap-1">
          {Navigation.filter((item) =>
            item.roles.includes(user?.role)
          ).map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.label}
                to={item.path}
                end={item.path === "/dashboard"}
                className={styleLien}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Déconnexion */}
      <div className="border-t border-slate-700 p-4">
        <button
          type="button"
          onClick={logout}
          title="Déconnexion"
          aria-label="Déconnexion"
          className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
        >
          <FiLogOut size={18} />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}
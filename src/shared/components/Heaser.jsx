
import { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  FiSun,
  FiMoon,
  FiLogOut,
  FiUser,
  FiMail,
  FiShield,
  FiChevronDown,
} from "react-icons/fi";

import ThemeStores from "../../core/stores/ThemeStores";
import useAuthStore from "../../core/stores/authStores";
import { Button, Modal } from "../../design-system";

const pageTitles = {
  "/dashboard": "Tableau de bord",
  "/stagiaires": "Stagiaires",
  "/projets": "Projets",
  "/taches": "Tâches",
  "/stagiaires/ajouter": "Ajouter un stagiaire",
  "/projets/ajouter": "Ajouter un projet",
};

export default function Header() {
  const location = useLocation();

  const [profilOuvert, setProfilOuvert] = useState(false);

  const theme = ThemeStores((state) => state.theme);
  const toggleTheme = ThemeStores((state) => state.toggleTheme);

  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const title = location.pathname.startsWith("/stagiaires/modifier")
    ? "Modifier un stagiaire"
    : location.pathname.startsWith("/projets/modifier")
    ? "Modifier un projet"
    : location.pathname === "/taches/ajouter"
    ? "Ajouter une tâche"
    : location.pathname.startsWith("/taches/") &&
      !location.pathname.includes("ajouter") &&
      !location.pathname.includes("modifier")
    ? "Détails de la tâche"
    : location.pathname.startsWith("/stagiaires/") &&
      !location.pathname.includes("ajouter")
    ? "Détails du stagiaire"
    : location.pathname.startsWith("/projets/") &&
      !location.pathname.includes("ajouter")
    ? "Détails du projet"
    : pageTitles[location.pathname] || "StageManager";

  const initiales = `${user?.prenom?.charAt(0) || ""}${user?.nom?.charAt(0) || ""}`.toUpperCase();

  const handleLogout = () => {
    setProfilOuvert(false);
    logout();
  };

  const choisirTheme = (nouveauTheme) => {
    if (theme !== nouveauTheme) {
      toggleTheme();
    }
  };

  return (
    <>
      <header className="fixed top-0 left-64 right-0 z-50 flex h-16 items-center justify-between border-b border-ligne bg-panneau px-6 font-sans text-txt">

        {/* Titre de la page */}
        <h1 className="shrink-0 text-lg font-semibold text-txt">
          {title}
        </h1>

        {/* Profil utilisateur */}
        <button
          type="button"
          onClick={() => setProfilOuvert(true)}
          className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-panneau2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-p3 text-sm font-semibold text-white">
            {initiales || "U"}
          </div>

          <div className="text-left">
            <p className="text-sm font-medium text-txt">
              {user?.prenom} {user?.nom}
            </p>

            <p className="text-xs text-dim">
              {user?.role}
            </p>
          </div>

          <FiChevronDown className="text-dim" />
        </button>
      </header>

      {/* Fenêtre du profil */}
      <Modal
        isOpen={profilOuvert}
        onClose={() => setProfilOuvert(false)}
        title="Mon profil"
        size="sm"
        className="items-start justify-end bg-transparent p-0"
        contentClassName="absolute right-6 top-20 w-80 max-w-none"
      >
        <div className="space-y-5">

          {/* Avatar et identité */}
          <div className="flex flex-col items-center border-b border-ligne pb-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-p3 text-2xl font-bold text-white">
              {initiales || "U"}
            </div>

            <h2 className="mt-3 text-lg font-semibold text-txt">
              {user?.prenom} {user?.nom}
            </h2>

            <p className="text-sm text-dim">
              {user?.role}
            </p>
          </div>

          {/* Informations utilisateur */}
          <div className="space-y-4">

            <div className="flex items-center gap-3">
              <FiUser className="text-info" size={20} />

              <div>
                <p className="text-xs text-dim">
                  Nom complet
                </p>

                <p className="text-sm font-medium text-txt">
                  {user?.prenom} {user?.nom}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FiMail className="text-info" size={20} />

              <div>
                <p className="text-xs text-dim">
                  Adresse e-mail
                </p>

                <p className="text-sm font-medium text-txt">
                  {user?.email || "Non renseignée"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <FiShield className="text-info" size={20} />

              <div>
                <p className="text-xs text-dim">
                  Rôle
                </p>

                <p className="text-sm font-medium text-txt">
                  {user?.role || "Non renseigné"}
                </p>
              </div>
            </div>

          </div>

        
          {/* Apparence */}
          <div className="flex items-center justify-between gap-3 border-t border-ligne pt-4">

            {/* Titre */}
            <h3 className="shrink-0 text-sm font-semibold text-txt">
              Apparence
            </h3>

            {/* Boutons de thème */}
            <div className="flex items-center gap-1 rounded-xl border border-ligne bg-panneau2/50 p-1">

              {/* Mode clair */}
              <button
                type="button"
                onClick={() => choisirTheme("light")}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  theme === "light"
                    ? "bg-info-doux text-info shadow-sm"
                    : "text-dim hover:bg-panneau hover:text-txt"
                }`}
              >
                <FiSun size={17} />
                <span>Clair</span>
              </button>

              {/* Mode sombre */}
              <button
                type="button"
                onClick={() => choisirTheme("dark")}
                className={`flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  theme === "dark"
                    ? "bg-info-doux text-info shadow-sm"
                    : "text-dim hover:bg-panneau hover:text-txt"
                }`}
              >
                <FiMoon size={17} />
                <span>Sombre</span>
              </button>

            </div>
          </div>


          {/* Déconnexion */}
          <Button
            variant="danger"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2"
          >
            <FiLogOut size={18} />
            Déconnexion
          </Button>

        </div>
      </Modal>
    </>
  );
}

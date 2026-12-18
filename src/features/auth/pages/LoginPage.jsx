
import LoginForm from "../components/loginForm";
import ThemeStores from "../../../core/stores/ThemeStores";
import {
  FiSun,
  FiMoon,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa6";

export default function LoginPage() {
  const theme = ThemeStores((state) => state.theme);
  const toggleTheme = ThemeStores((state) => state.toggleTheme);

  return (
    <div className="grid min-h-screen font-sans grid-cols-1 lg:grid-cols-2">

      {/* PARTIE GAUCHE : PRÉSENTATION */}
      <section className="flex min-h-screen flex-col justify-between bg-slate-950 p-8 text-white lg:p-12">

        {/* Logo */}
        <div>
          <h2 className="flex items-center text-xl font-bold tracking-tight">
            <span className="mr-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500">
              <FaGraduationCap size={20} />
            </span>
            StageManager
          </h2>
        </div>

        {/* Présentation */}
        <div className="mx-auto w-full max-w-xl py-12">

          <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
            Pilotez vos stages et projets en toute clarté.
          </h1>

          <p className="mt-4 text-sm leading-6 text-gray-300 sm:text-base">
            Un espace centralisé pour gérer vos stagiaires,
            suivre l'avancement des projets et valider les tâches soumises.
          </p>

          {/* Cartes de présentation */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Espace administrateur */}
            <div className="rounded-xl border border-gray-700 bg-gray-900 p-4">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                  <FiShield size={21} />
                </span>

                <span className="text-xs text-gray-400">
                  Supervision
                </span>
              </div>

              <h3 className="mt-4 font-semibold">
                Espace Administrateur
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-400">
                Stagiaires, projets, tâches et validation des soumissions.
              </p>
            </div>

            {/* Espace stagiaire */}
            <div className="rounded-xl border border-gray-700 bg-gray-900 p-4">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
                  <FiUser size={21} />
                </span>

                <span className="text-xs text-gray-400">
                  Suivi personnel
                </span>
              </div>

              <h3 className="mt-4 font-semibold">
                Espace Stagiaire
              </h3>

              <p className="mt-2 text-xs leading-5 text-gray-400">
                Consultation des projets, tâches, commentaires et soumissions.
              </p>
            </div>

          </div>
        </div>

        {/* Pied de page */}
        <p className="text-xs text-gray-400">
          StageManager - Gestion et suivi des stagiaires
        </p>

      </section>

      {/* PARTIE DROITE : CONNEXION */}
      <section className="relative flex min-h-screen items-center justify-center bg-page p-6 text-txt">

        {/* Changement de thème */}
        <button
          type="button"
          onClick={toggleTheme}
          className="absolute right-6 top-6 flex cursor-pointer items-center gap-2 rounded-lg border border-ligne bg-panneau px-3 py-2 text-sm text-dim transition hover:bg-panneau2 hover:text-txt"
        >
          {theme === "light" ? (
            <>
              <FiMoon size={17} />
              Mode sombre
            </>
          ) : (
            <>
              <FiSun size={17} />
              Mode clair
            </>
          )}
        </button>

        {/* Formulaire */}
    
<div className="w-full max-w-sm rounded-xl border border-ligne bg-panneau p-6 shadow-sm">

  <div className="mb-6">
    <h1 className="text-xl font-bold text-txt">
      Connexion
    </h1>

    <p className="mt-2 text-xs text-dim">
      Saisissez vos identifiants pour accéder à votre espace.
    </p>
  </div>

  <LoginForm />

</div>

      </section>

    </div>
  );
}

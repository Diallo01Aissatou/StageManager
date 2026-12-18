import { Card } from "../../../design-system";
import { FiUsers, FiFolder, FiCheckSquare, FiTrendingUp } from "react-icons/fi";
export default function StatistiquesCards({ stats }) {

  const statistiques = [
    {
      titre: "Stagiaires actifs",
      valeur: stats.totalStagiaires,
      detail: `sur ${stats.stagiairesActifs} au total`,
      Icon: FiUsers,
    },
    {
      titre: "Total projets",
      valeur: stats.totalProjets,
      detail: "Projets enregistrés",
      Icon: FiFolder,
    },
    {
      titre: "Tâches suivies",
      valeur: stats.totalTaches,
      detail: `${stats.tachesTerminees} terminées .
     ${stats.tachesEnCours} en cours`,
      Icon: FiCheckSquare
    },
    {
      titre: "Avancement global",
      valeur: `${stats.tauxAvancement}%`,
      detail: "",
      Icon: FiTrendingUp,
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistiques.map((stat) => {
        const Icon = stat.Icon;

        return (
          <Card
            key={stat.titre}
            className="border border-gray-100 bg-white p-5 shadow-sm  text-gray-900 dark:border-slate-700 dark:bg-slate-800 dark:text-gray-100"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium">
                {stat.titre}
              </p>

              <div className="rounded-lg bg-blue-100 text-blue-600 ">
                <Icon size={18} className={`m-2 ${stat.titre === "Tâches suivies" ? "text-green-500 bg-green-200" : "text-gray-500"}`} />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <h2 className="text-3xl font-bold">
                {stat.valeur}
              </h2>

              {stat.detail.trim() && (
                <p className="text-xs">
                  {stat.detail}
                </p>
              )}
            </div>

            {stat.titre.trim() === "Avancement global" && (
              <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-gray-200">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${stats.tauxAvancement}%` }}
                />
              </div>
            )}
          </Card>
        );
      })}
    </div>
  )
}


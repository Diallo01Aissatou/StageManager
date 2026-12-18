import { Card } from "../../../design-system"
import { FiFolder, FiCheckSquare, FiCalendar } from "react-icons/fi"

const formatDate = (date) => {
    if (!date) return null

    const parsedDate = new Date(date)
    return Number.isNaN(parsedDate.getTime())
        ? null
        : parsedDate.toLocaleDateString("fr-FR")
}

export default function StatistiquesStagiaireCard({stats}) {
    const dateDebut = formatDate(stats?.periodeStage?.dateDebut)
    const dateFin = formatDate(stats?.periodeStage?.dateFin)
    const periodeStage = dateDebut && dateFin
        ? `${dateDebut} - ${dateFin}`
        : dateDebut || dateFin || "Non définie"
    const statutStage = stats?.periodeStage?.statut
        ?.replaceAll("_", " ")
        .toLocaleLowerCase("fr-FR")

    const statistiques=[
        {
            titre:"Mes projets",
            valeur: stats?.totalProjets ?? 0,
            icone: FiFolder
        },
          {
            titre:"Mes tâches",
            valeur: stats?.totalTaches ?? 0,
             detail: `${stats?.tachesTerminees ?? 0} terminées · ${stats?.tachesEnCours ?? 0} en cours · ${stats?.tachesAFaire ?? 0} à faire · ${stats?.tachesEnAttente ?? 0} en attente`,
            icone: FiCheckSquare
        },
        {
            titre:"Periode de stage",
              valeur: periodeStage,
              detail: statutStage
                  ? statutStage.charAt(0).toLocaleUpperCase("fr-FR") + statutStage.slice(1)
                  : "",
            icone: FiCalendar
        },
      
    ]
 return (
  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
    {statistiques.map((stat) => {
      const Icon = stat.icone;

      return (
        <Card key={stat.titre}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-dim">
              {stat.titre}
            </h3>
             <div
               className={`rounded-lg p-2 ${
                 stat.titre === "Mes tâches"
                   ? "bg-ok-doux text-ok"
                   : "bg-info-doux text-info"
               }`}
             >
            <Icon size={18} />
            </div>
          </div>

          <p className="mt-3 text-xl font-bold text-txt">
            {stat.valeur}
          </p>
          {stat.detail && (
            <p className="mt-1 text-xs text-dim">
              {stat.detail}
            </p>
          )}
        </Card>
      );
    })}
  </div>
);
}

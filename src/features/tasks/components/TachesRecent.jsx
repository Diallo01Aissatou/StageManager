
import { EmptyState, Card } from "../../../design-system";
import {
  FiFileText,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

export default function TachesRecent({ taches }) {
  return (
    <Card className="flex flex-col justify-center gap-6 p-5">
      <div className="flex flex-col gap-2 border-b border-ligne pb-4">
        <h2 className="text-lg font-semibold text-txt">Mes tâches récentes</h2>
        <p className="text-sm text-dim">
          Suivi récent des tâches.
        </p>
      </div>

      {!taches || taches.length === 0 ? (
        <EmptyState
          title="Aucune tâche récente"
          description="Les dernières tâches apparaîtront ici"
        />
      ) : (
        <div className="divide-y divide-ligne">
          {taches.map((tache) => {
            const Icon =
              tache.statut === "EN_ATTENTE_VALIDATION"
                ? FiClock
                : tache.statut === "TERMINE"
                  ? FiCheckCircle
                  : tache.statut === "EN_COURS"
                    ? FiClock
                    : FiFileText;

            return (
              <div
                key={tache._id}
                className="flex items-center gap-4 bg-panneau py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex shrink-0 items-center justify-center rounded-full p-2 ${
                      tache.statut === "TERMINE"
                        ? "bg-ok-doux text-ok"
                        : "bg-vigilance-doux text-vigilance"
                    }`}
                  >
                    <Icon size={18} />
                  </div>

                  <div>
                    <p className="font-medium text-txt">
                      {tache.titre}
                    </p>

                    <p className="mt-1 text-sm text-dim">
                      {tache.projet?.titre || "Projet non défini"}
                    </p>
                  </div>
                </div>

                <div className="ml-auto shrink-0">
                  {tache.statut && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        tache.statut === "A_FAIRE"
                          ? "bg-vigilance-doux text-vigilance"
                          : tache.statut === "EN_COURS"
                            ? "bg-info-doux text-info"
                            : tache.statut === "EN_ATTENTE_VALIDATION"
                              ? "bg-vigilance-doux text-vigilance"
                              : tache.statut === "TERMINE"
                                ? "bg-ok-doux text-ok"
                                : "bg-panneau2 text-dim"
                      }`}
                    >
                      {tache.statut === "A_FAIRE"
                        ? "À faire"
                        : tache.statut === "EN_COURS"
                          ? "En cours"
                          : tache.statut === "EN_ATTENTE_VALIDATION"
                            ? "En attente de validation"
                            : tache.statut === "TERMINE"
                              ? "Terminé"
                              : tache.statut}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

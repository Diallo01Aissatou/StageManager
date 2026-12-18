import {
  FiCalendar,
  FiUser,
  FiCheckCircle,
} from "react-icons/fi";

import { Card } from "../../../design-system";

export default function ProjetDetail({ projet }) {
  const formaterDate = (date) => {
    if (!date) return "Non définie";
    return new Date(date).toLocaleDateString("fr-FR");
  };

  const avancement = Math.min(
    100,
    Math.max(0, projet.avancement || 0)
  );

  return (
    <div className="space-y-6">
      {/* Informations générales du projet */}
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-txt">
              {projet.titre}
            </h1>

            <p className="mt-2 text-sm text-dim">
              {projet.description || "Aucune description disponible."}
            </p>
          </div>

          <span className="rounded-full bg-info-doux px-3 py-1 text-sm font-medium text-info">
            {avancement} %
          </span>
        </div>

        {/* Barre de progression */}
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-panneau2">
          <div
            className="h-full rounded-full bg-p3 transition-all"
            style={{ width: `${avancement}%` }}
          />
        </div>

        {/* Dates */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-sm text-dim">
              <FiCalendar size={16} />
              Date de début
            </p>

            <p className="mt-1 font-medium text-txt">
              {formaterDate(projet.dateDebut)}
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 text-sm text-dim">
              <FiCalendar size={16} />
              Date limite
            </p>

            <p className="mt-1 font-medium text-txt">
              {formaterDate(projet.dateLimite)}
            </p>
          </div>
        </div>
      </Card>

      {/* Tâches associées */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-txt">
            Tâches associées
          </h2>

          <p className="text-sm text-dim">
            {projet.taches?.length || 0} tâche(s) associée(s) à ce projet.
          </p>
        </div>

        {!projet.taches || projet.taches.length === 0 ? (
          <Card className="text-center">
            <FiCheckCircle className="mx-auto text-faint" size={28} />

            <p className="mt-3 font-medium text-txt">
              Aucune tâche pour ce projet
            </p>

            <p className="mt-1 text-sm text-dim">
              Les tâches associées apparaîtront ici.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {projet.taches.map((tache) => (
              <Card key={tache._id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-semibold text-txt">
                    {tache.titre}
                  </h3>

                  <span className="rounded-full bg-info-doux px-3 py-1 text-xs font-medium text-info">
                    {tache.statut}
                  </span>
                </div>

                <p className="mt-2 text-sm text-dim">
                  {tache.description || "Aucune description disponible."}
                </p>

                <div className="mt-4 space-y-3 border-t border-ligne pt-3">
                  <p className="flex items-center gap-2 text-sm text-dim">
                    <FiUser size={16} />
                    {tache.stagiaire
                      ? `${tache.stagiaire.prenom} ${tache.stagiaire.nom}`
                      : "Non assigné"}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-dim">
                    <FiCalendar size={16} />
                    Échéance : {formaterDate(tache.echeance)}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
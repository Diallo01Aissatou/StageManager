
import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import { Card } from "../../../design-system";

export default function ProjetsTableau({
  projets = [],
  emptyMessage = "Aucun projet enregistré",
  emptyDescription = "Les projets ajoutés apparaîtront ici.",
  onModifier,
  onSupprimer,
  onVoirTaches,
  onVoirDetail,
  showActions = true,
}) {
  const formaterDate = (date) => {
    if (!date) return "Non définie";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  if (projets.length === 0) {
    return (
      <div className="rounded-xl border border-ligne bg-panneau p-8 text-center">
        <p className="font-medium text-txt">
          {emptyMessage}
        </p>
        <p className="mt-1 text-sm text-dim">
          {emptyDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
      {projets.map((projet) => (
        <Card
          key={projet._id}
          className="
            h-full border border-ligne bg-panneau p-5
            flex flex-col
            shadow-sm shadow-slate-200/60
            transition-all duration-300 ease-out
           hover:-translate-y-3 hover:scale-[1.04]
            hover:border-info/40
            hover:shadow-2xl hover:shadow-blue-300/50
            dark:shadow-black/10
            dark:hover:shadow-blue-950/30
          "
        >
          {/* Titre et progression */}
          <div className="flex items-start justify-between gap-3">
            <h2 className="font-semibold text-txt transition-colors duration-300 group-hover:text-info">
              {projet.titre}
            </h2>

            <span className="rounded-full bg-info-doux px-3 py-1 text-sm font-semibold text-info">
              {projet.avancement || 0} %
            </span>
          </div>

          {/* Description */}
          <p className="mt-3 min-h-10 text-sm leading-relaxed text-dim">
            {projet.description || "Aucune description disponible."}
          </p>

          {/* Barre de progression */}
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-panneau2">
            <div
              className="h-full rounded-full bg-p3 transition-all duration-700 ease-out"
              style={{
                width: `${Math.min(100, Math.max(0, projet.avancement || 0))}%`,
              }}
            />
          </div>

          {/* Informations du projet */}
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <span className="text-dim">Période</span>

              <span className="text-right text-txt">
                {formaterDate(projet.dateDebut)} -{" "}
                {formaterDate(projet.dateLimite)}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-dim">Stagiaires affectés</span>

              <span className="font-medium text-txt">
                {projet.stagiaires?.length || 0}
              </span>
            </div>

            <div className="flex justify-between gap-3">
              <span className="text-dim">Tâches liées</span>

              <span className="font-medium text-txt">
                {projet.total || 0} tâches
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between border-t border-ligne pt-3">
            <button
              type="button"
              onClick={() => onVoirTaches?.(projet)}
              className="cursor-pointer text-sm font-medium text-lien transition-all duration-200 hover:translate-x-1 hover:text-info"
            >
              Voir les tâches →
            </button>

            {showActions && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onModifier?.(projet)}
                  className="cursor-pointer rounded-lg p-2 text-dim transition-all duration-200 hover:scale-110 hover:bg-info-doux hover:text-info"
                  title="Modifier le projet"
                >
                  <FiEdit2 size={17} />
                </button>

                <button
                  type="button"
                  onClick={() => onVoirDetail?.(projet)}
                  title="Voir les détails"
                  className="cursor-pointer rounded-lg p-2 text-dim transition-all duration-200 hover:scale-110 hover:bg-info-doux hover:text-info"
                >
                  <FiEye size={18} />
                </button>

                <button
                  type="button"
                  onClick={() => onSupprimer?.(projet)}
                  className="cursor-pointer rounded-lg p-2 text-dim transition-all duration-200 hover:scale-110 hover:bg-alerte-doux hover:text-alerte"
                  title="Supprimer le projet"
                >
                  <FiTrash2 size={18} />
                </button>
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}

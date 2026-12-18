
import { FiArrowRight } from "react-icons/fi";
import { Card } from "../../../design-system";

export default function MesProjetsCard({
  projet,
  onVoirDetail,
  onVoirTaches,
}) {
  const formaterDate = (date) => {
    if (!date) return "Non définie";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  const avancement = Math.min(
    100,
    Math.max(0, projet.avancement || 0)
  );

  return (
    <Card
      className="
        h-full border border-ligne bg-panneau p-5
        flex flex-col
        shadow-sm shadow-slate-200/60
        transition-all duration-300 ease-out
        hover:-translate-y-3
        hover:scale-[1.04]
        hover:border-info/50
        hover:shadow-2xl hover:shadow-blue-300/50
        dark:shadow-black/10
        dark:hover:shadow-blue-950/40
      "
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-semibold text-txt">
          {projet.titre}
        </h2>

        <span className="text-sm font-medium text-info">
          {avancement} %
        </span>
      </div>

      <p className="mt-3 min-h-10 text-sm leading-relaxed text-dim">
        {projet.description || "Aucune description disponible."}
      </p>

      <div className="mt-4 h-2 overflow-hidden rounded-full bg-panneau2">
        <div
          className="h-full rounded-full bg-p3 transition-all"
          style={{ width: `${avancement}%` }}
        />
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between gap-3">
          <span className="text-dim">
            Date de début
          </span>

          <span className="text-txt">
            {formaterDate(projet.dateDebut)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-dim">
            Date limite
          </span>

          <span className="text-txt">
            {formaterDate(projet.dateLimite)}
          </span>
        </div>

        <div className="flex justify-between gap-3">
          <span className="text-dim">
            Mes tâches associées
          </span>

          <span className="font-medium text-txt">
            {projet.total || 0} tâches
          </span>
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ligne pt-3">
        <button
          type="button"
          onClick={() => onVoirDetail(projet)}
          className="cursor-pointer text-sm font-medium text-lien hover:opacity-80"
        >
          Voir les détails
        </button>

        <button
          type="button"
          onClick={() => onVoirTaches(projet)}
          className="flex cursor-pointer items-center gap-1 text-sm font-medium text-lien hover:opacity-80"
        >
          Consulter mes tâches
          <FiArrowRight size={15} />
        </button>
      </div>
    </Card>
  );
}

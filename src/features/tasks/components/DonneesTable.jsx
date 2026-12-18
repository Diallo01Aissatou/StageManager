import { FiEdit2, FiTrash2, FiEye } from "react-icons/fi";
import { Button } from "../../../design-system";

const DonneesTable = (onModifier, onSupprimer, onVoir) => {
  return [
    {
      key: "titre",
      label: "Tâche",
      render: (item) => (
        <div>
          <p className="font-medium text-txt">
            {item.titre}
          </p>
          <p className="text-xs text-dim">
            {item.description || "Aucune description"}
          </p>
        </div>
      ),
    },
    {
      key: "projet",
      label: "Projet",
      render: (item) => item.projet?.titre || "Non défini",
    },
    {
      key: "stagiaire",
      label: "Stagiaire",
      render: (item) =>
        item.stagiaire
          ? `${item.stagiaire.prenom} ${item.stagiaire.nom}`
          : "Non affecté",
    },
    {
      key: "echeance",
      label: "Échéance",
      render: (item) =>
        item.echeance
          ? new Date(item.echeance).toLocaleDateString("fr-FR")
          : "Non définie",
    },
    {
      key: "statut",
      label: "Statut",
      render: (item) => {
        const couleurs = {
          A_FAIRE: "bg-info-doux text-info",
          EN_COURS: "bg-vigilance-doux text-vigilance",
          EN_ATTENTE_VALIDATION: "bg-vigilance-doux text-vigilance",
          TERMINE: "bg-ok-doux text-ok",
        };

        const libelles = {
          A_FAIRE: "À faire",
          EN_COURS: "En cours",
          EN_ATTENTE_VALIDATION: "En attente de validation",
          TERMINE: "Terminé",
        };

        return (
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              couleurs[item.statut] ||
              "bg-panneau2 text-dim"
            }`}
          >
            {libelles[item.statut] || item.statut}
          </span>
        );
      },
    },
    {
      key: "actions",
      label: "Actions",
      render: (item) => (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onVoir(item)}
            className="text-dim hover:text-info"
          >
            <FiEye size={16} />
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onModifier(item)}
            className="text-dim hover:text-info"
          >
            <FiEdit2 size={16} />
          </Button>

          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => onSupprimer(item)}
            className="text-dim hover:text-alerte"
          >
            <FiTrash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];
};

export default DonneesTable;
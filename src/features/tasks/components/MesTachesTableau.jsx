import { FiEye } from "react-icons/fi";
import { Table, Button } from "../../../design-system";

const DonneesTable = (onVoirDetail) => [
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
            couleurs[item.statut] || "bg-panneau2 text-dim"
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
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={() => onVoirDetail(item)}
      >
        <FiEye size={16} />
      </Button>
    ),
  },
];

export default function MesTachesTableau({
  taches = [],
  loading = false,
  onVoirDetail,
}) {
  return (
    <div className="w-full">
      <Table
        className="w-full"
        headers={DonneesTable(onVoirDetail)}
        data={taches}
        loading={loading}
        emptyMessage="Aucune tâche trouvée"
        emptyDescription="Les tâches qui vous seront affectées apparaîtront ici."
      />
    </div>
  );
}
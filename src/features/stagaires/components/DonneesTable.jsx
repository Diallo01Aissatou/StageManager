
import { FiEdit2, FiEye } from "react-icons/fi";
import StagiaireDelete from "./StagiaireDlelete";

const StagiairesTableauData = (onModifier, onVoirDetail) => [
  {
    key: "nom",
    label: "Nom & Prénom",
    render: (item) => `${item.nom} ${item.prenom} `,
  },
  {
    key: "email",
    label: "Email",
  },
  {
    key: "telephone",
    label: "Téléphone",
  },
  {
    key: "dates",
    label: "Dates du stage",
    render: (item) =>
      `${new Date(item.dateDebut).toLocaleDateString("fr-FR")} - ${new Date(item.dateFin).toLocaleDateString("fr-FR")}`,
  },
  {
    key: "domaineFormation",
    label: "Domaine de formation",
  },
  {
    key: "statut",
    label: "Statut",
    render: (item) => {
      const couleurs = {
        ACTIF: "bg-ok-doux text-ok",
        TERMINE: "bg-info-doux text-info",
        SUSPENDU: "bg-alerte-doux text-alerte",
      };

      return (
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            couleurs[item.statut] ||
            "bg-panneau2 text-dim"
          }`}
        >
          {item.statut}
        </span>
      );
    },
  },
  {
    key: "actions",
    label: "Actions",
    render: (item) => (
      <div className="flex items-center gap-3 ">
        <button
          type="button" 
          title="Modifier"
          onClick={()=>onModifier(item)}
          className="cursor-pointer text-dim transition-colors hover:text-info"
        >
          <FiEdit2 size={17} />
        </button>
          <button
        type="button"
        title="Voir les détails"
        onClick={() => onVoirDetail(item)}
        className="cursor-pointer text-dim transition-colors hover:text-info"
      >
        <FiEye size={17} />
      </button>
       <StagiaireDelete stagiaire={item}/>
      </div>
    ),
  },
];

export default StagiairesTableauData;

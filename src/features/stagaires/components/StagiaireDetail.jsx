import {
  FiUser,
  FiMail,
  FiPhone,
  FiCalendar,
  FiBriefcase,
} from "react-icons/fi";

import { Card } from "../../../design-system";

export default function StagiaireDetail({ stagiaire }) {
  const formaterDate = (date) => {
    if (!date) return "Non renseignée";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  const informations = [
    {
      label: "Prénom",
      valeur: stagiaire.prenom || "Non renseigné",
      icon: FiUser,
    },
    {
      label: "Nom",
      valeur: stagiaire.nom || "Non renseigné",
      icon: FiUser,
    },
    {
      label: "Adresse email",
      valeur: stagiaire.email || "Non renseignée",
      icon: FiMail,
    },
    {
      label: "Téléphone",
      valeur: stagiaire.telephone || "Non renseigné",
      icon: FiPhone,
    },
    {
      label: "Date de début",
      valeur: formaterDate(stagiaire.dateDebut),
      icon: FiCalendar,
    },
    {
      label: "Date de fin",
      valeur: formaterDate(stagiaire.dateFin),
      icon: FiCalendar,
    },
    {
      label: "Statut",
      valeur: stagiaire.statut || "Non renseigné",
      icon: FiBriefcase,
    },
  ];

  return (
    <Card>
      <div className="mb-6 flex items-center gap-4 border-b border-ligne pb-5">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-info-doux text-info">
          <FiUser size={26} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-txt">
            {stagiaire.prenom} {stagiaire.nom}
          </h2>

          <p className="text-sm text-dim">
            Informations personnelles
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {informations.map((information) => {
          const Icon = information.icon;

          return (
            <div key={information.label} className="flex items-start gap-3">
              <div className="rounded-lg bg-panneau2 p-2 text-dim">
                <Icon size={18} />
              </div>

              <div>
                <p className="text-sm text-dim">
                  {information.label}
                </p>

                <p className="mt-1 font-medium text-txt">
                  {information.valeur}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
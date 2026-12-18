
import { Select, Input, Button } from "../../../design-system";

export default function TachesFiltres({
  projets = [],
  stagiaires = [],
  filtres,
  onChange,
  onReset,
  
}) {
  const projetsOptions = projets.map((projet) => ({
    value: projet._id,
    label: projet.titre,
  }));

  const stagiairesOptions = stagiaires.map((stagiaire) => ({
    value: stagiaire._id,
    label: `${stagiaire.prenom} ${stagiaire.nom}`,
  }));

  const statutsOptions = [
    { value: "A_FAIRE", label: "À faire" },
    { value: "EN_COURS", label: "En cours" },
    { value: "EN_ATTENTE_VALIDATION", label: "En attente de validation" },
    { value: "TERMINE", label: "Terminé" },
  ];

  return (
    <div className="rounded-xl border border-ligne bg-panneau p-5 text-txt shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-txt">
          Filtrer les tâches
        </h2>
        <p className="text-sm text-dim">
          Retrouvez rapidement les tâches selon vos critères.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Select
          label="Projet"
          placeholder="Tous les projets"
          options={projetsOptions}
          value={filtres.projet}
        onChange={(e) => onChange("projet", e.target.value)}
        className='outline-none  border-gray-200 border-2'
        />

        <Select
          label="Stagiaire"
          placeholder="Tous les stagiaires"
          options={stagiairesOptions}
          value={filtres.stagiaire}
         onChange={(e) => onChange("stagiaire", e.target.value)}
          className='outline-none  border-gray-200 border-2'
        />

        <Select
          label="Statut"
          placeholder="Tous les statuts"
          options={statutsOptions}
          value={filtres.statut}
        onChange={(e) => onChange("statut", e.target.value)}
         className='outline-none  border-gray-200 border-2'
        />

        <Input
          label="Échéance du"
          type="date"
          value={filtres.du}
          onChange={(e) => onChange("du", e.target.value)}
           className='outline-none  border-gray-200 border-2'
        />

        <Input
          label="Échéance au"
          type="date"
          value={filtres.au}
          onChange={(e) => onChange("au", e.target.value)}
           className='outline-none  border-gray-200 border-2'
        />
      </div>

      <div className="mt-4 flex justify-end">
        <Button type="button" variant="outline" onClick={onReset}>
          Réinitialiser
        </Button>
      </div>
    </div>
  );
}

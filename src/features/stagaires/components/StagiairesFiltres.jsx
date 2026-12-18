
import { Input, Button, Select } from "../../../design-system";
import { FiPlus, FiSearch } from "react-icons/fi";

export default function StagiairesFiltres({
  recherche,
  setRecherche,
  statut,
  setStatut,
  onAjouter,
}) {
  return (
    <div className="flex w-full items-center gap-4">

      {/* Zone des filtres */}
      <div className="flex flex-1  gap-4">

        <div className="flex-1">
          <Input
            icon={FiSearch}
            placeholder="Rechercher par nom ou email..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="w-full"
          />
        </div>

        <div className="flex-1">
          <Select
            value={statut}
            onChange={(e) => setStatut(e.target.value)}
            placeholder="Tous les statuts"
            options={[
              { value: "", label: "Tous les statuts" },
              { value: "ACTIF", label: "Actif" },
              { value: "TERMINE", label: "Terminé" },
              { value: "SUSPENDU", label: "Suspendu" },
            ]}
            className="w-full"
          />
        </div>

      </div>

      {/* Bouton */}
      <Button onClick={onAjouter}>
        <FiPlus size={18} />
        Ajouter un stagiaire
      </Button>

    </div>
  );
}


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiPlus } from "react-icons/fi";

import { Spinner, Button } from "../../../design-system";
import useProjets from "../hooks/useProjets";
import ProjetsTableau from "../components/ProjetsTableau";
import ProjetAjout from "../components/ProjetAjout";
import ProjetEditForm from "../components/ProjetEditForm";
import ProjetSuppression from "../components/ProjetSuppression";

export default function ProjetsPage() {
  const navigate = useNavigate();

  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [projetSelectionne, setProjetSelectionne] = useState(null);
  const [projetASupprimer, setProjetASupprimer] = useState(null);

  // Récupération des projets
  const {
    data: projets = [],
    isLoading,
    isError,
    error,
  } = useProjets();

  // Ouvrir le formulaire d'ajout
  const handleAjouter = () => {
    setProjetSelectionne(null);
    setFormulaireOuvert(true);
  };

  // Ouvrir le formulaire de modification
  const handleModifier = (projet) => {
    setProjetSelectionne(projet);
    setFormulaireOuvert(true);
  };

  // Fermer le formulaire
  const handleFermerFormulaire = () => {
    setFormulaireOuvert(false);
    setProjetSelectionne(null);
  };

  // Supprimer un projet
  const handleSupprimer = (projet) => {
    setProjetASupprimer(projet);
  };

  // Fermer la fenêtre de suppression
  const handleFermerSuppression = () => {
    setProjetASupprimer(null);
  };

  // Consulter les tâches du projet
  const handleVoirTaches = (projet) => {
    navigate(`/taches?projet=${projet._id}`, {
      state: {
        projet_id: projet._id,
        name: projet.titre,
      },
    });
  };

  // Consulter les détails du projet
  const handleVoirDetail = (projet) => {
    navigate(`/projets/${projet._id}`);
  };

  // Chargement
  if (isLoading) {
    return <Spinner label="En cours de chargement..." />;
  }

  // Erreur
  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement des projets : {error.message}
      </p>
    );
  }

  const aucunProjet = projets.length === 0;

  const messageVide = aucunProjet
    ? "Aucun projet enregistré"
    : "Aucun projet disponible.";

  const descriptionVide = aucunProjet
    ? "Les projets ajoutés apparaîtront ici."
    : "Les projets apparaîtront ici lorsqu'ils seront disponibles.";

  return (
    <div className="space-y-6 font-sans">

      {/* Bouton ajouter */}
      <div className="flex justify-end">
        <Button onClick={handleAjouter}>
          <FiPlus size={18} />
          Ajouter un projet
        </Button>
      </div>

      {/* Liste des projets */}
      <ProjetsTableau
        projets={projets}
        emptyMessage={messageVide}
        emptyDescription={descriptionVide}
        onModifier={handleModifier}
        onSupprimer={handleSupprimer}
        onVoirTaches={handleVoirTaches}
        onVoirDetail={handleVoirDetail}
      />

      {/* Formulaire d'ajout ou de modification */}
      {formulaireOuvert && (
        projetSelectionne ? (
          <ProjetEditForm
            id={projetSelectionne._id}
            onCancel={handleFermerFormulaire}
          />
        ) : (
          <ProjetAjout
            onCancel={handleFermerFormulaire}
          />
        )
      )}

      {/* Suppression */}
      <ProjetSuppression
        projet={projetASupprimer}
        isOpen={Boolean(projetASupprimer)}
        onClose={handleFermerSuppression}
      />

    </div>
  );
}

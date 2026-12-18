
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import UseStagiaires from "../hooks/UseGetStagiaires";
import { Spinner } from "../../../design-system";
import StagiairesFiltres from "../components/StagiairesFiltres";
import StagiaireAjout from "../components/StagiaireAjout";
import StagiaireUpdate from "../components/StagiairesEditForm";
import { StagiairesTableaux } from "..";

export default function StagiairesPage() {
  const navigate = useNavigate();

  const [recherche, setRecherche] = useState("");
  const [statut, setStatut] = useState("");

  // Gestion de l'ouverture du formulaire
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);

  // Stagiaire sélectionné pour la modification
  const [stagiaireSelectionne, setStagiaireSelectionne] = useState(null);

  const {
    data: stagiaires = [],
    isLoading,
    isError,
    error,
  } = UseStagiaires();

  // Ouvrir le formulaire d'ajout
  const handleAjouter = () => {
    setStagiaireSelectionne(null);
    setFormulaireOuvert(true);
  };

  // Ouvrir le formulaire de modification
  const handleModifier = (stagiaire) => {
    setStagiaireSelectionne(stagiaire);
    setFormulaireOuvert(true);
  };

  // Fermer le formulaire
  const handleFermerFormulaire = () => {
    setFormulaireOuvert(false);
    setStagiaireSelectionne(null);
  };

  const handleVoirDetail = (stagiaire) => {
    navigate(`/stagiaires/${stagiaire._id}`);
  };

  if (isLoading) {
    return <Spinner label="En cours de chargement..." />;
  }

  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement des stagiaires : {error.message}
      </p>
    );
  }

  // Filtrage des stagiaires
  const stagiairesFiltres = stagiaires.filter((valeurs) => {
    const rechercheCorrespond =
      `${valeurs.prenom} ${valeurs.nom} ${valeurs.email}`
        .toLowerCase()
        .includes(recherche.toLowerCase());

    const statutCorrespond =
      statut === "" || valeurs.statut === statut;

    return rechercheCorrespond && statutCorrespond;
  });

  const aucunStagiaire = stagiaires.length === 0;

  const messageVide = aucunStagiaire
    ? "Aucun stagiaire enregistré"
    : "Aucun résultat trouvé.";

  const descriptionVide = aucunStagiaire
    ? "Les stagiaires ajoutés apparaîtront ici."
    : "Essayez de modifier votre recherche ou vos filtres.";

  return (
    <div className="space-y-6 font-sans">

      {/* Filtres */}
      <StagiairesFiltres
        recherche={recherche}
        setRecherche={setRecherche}
        statut={statut}
        setStatut={setStatut}
        onAjouter={handleAjouter}
      />

      {/* Liste des stagiaires */}
      <StagiairesTableaux
        emptyMessage={messageVide}
        emptyDescription={descriptionVide}
        className="divide-ligne"
        stagiaires={stagiairesFiltres}
        onModifier={handleModifier}
        onVoirDetail={handleVoirDetail}
      />

      {/* Formulaire d'ajout ou de modification */}
      {formulaireOuvert && (
        stagiaireSelectionne ? (
          <StagiaireUpdate
            stagiaire={stagiaireSelectionne}
            onCancel={handleFermerFormulaire}
          />
        ) : (
          <StagiaireAjout
            onCancel={handleFermerFormulaire}
          />
        )
      )}

    </div>
  );
}


import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { Button, Spinner } from "../../../design-system";
import { FiPlus } from "react-icons/fi";

import TachesFiltres from "../components/TachesFiltres";
import TachesTableau from "../components/TachesTableau";
import TacheDeleteModal from "../components/TacheDeleteModal";
import TacheCreateForm from "../components/TacheCreateForm";
import TacheEditForm from "../components/TacheEditForm";

import UseGetTaches from "../hooks/UseGetTaches";
import UseDeleteTache from "../hooks/UseDeleteTache";

import useProjets from "../../projects/hooks/useProjets";
import UseStagiaires from "../../stagaires/hooks/UseGetStagiaires";

import { tacheFiltresDefaultValues } from "../schemas/tacheFiltresDefaultValues";

export default function TachesPage() {
  const navigate = useNavigate();
  const location = useLocation();

  // Récupérer l'identifiant du projet transmis par la page Projets
  const projet_id = location.state?.projet_id || "";

  // Gestion des filtres
  const [filtres, setFiltres] = useState(() => ({
    ...tacheFiltresDefaultValues,
    projet: projet_id,
  }));

  // Gestion du formulaire d'ajout et de modification
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [tacheSelectionnee, setTacheSelectionnee] = useState(null);

  // Gestion de la suppression
  const [suppressionOuverte, setSuppressionOuverte] = useState(false);
  const [tacheASupprimer, setTacheASupprimer] = useState(null);

  const {
    mutate: supprimerTache,
    isPending,
  } = UseDeleteTache();

  // Modifier un filtre
  const handleChangeFiltre = (nom, valeur) => {
    setFiltres((anciensFiltres) => ({
      ...anciensFiltres,
      [nom]: valeur,
    }));
  };

  // Réinitialiser les filtres
  const handleResetFiltres = () => {
    setFiltres(tacheFiltresDefaultValues);
  };

  // Ouvrir le formulaire d'ajout
  const handleAjouter = () => {
    setTacheSelectionnee(null);
    setFormulaireOuvert(true);
  };

  // Ouvrir le formulaire de modification
  const handleModifier = (tache) => {
    setTacheSelectionnee(tache);
    setFormulaireOuvert(true);
  };

  // Fermer le formulaire
  const handleFermerFormulaire = () => {
    setFormulaireOuvert(false);
    setTacheSelectionnee(null);
  };

  // Ouvrir la confirmation de suppression
  const handleSupprimer = (tache) => {
    setTacheASupprimer(tache);
    setSuppressionOuverte(true);
  };

  // Confirmer la suppression
  const handleConfirmerSuppression = () => {
    if (!tacheASupprimer) return;

    supprimerTache(tacheASupprimer._id, {
      onSuccess: () => {
        setSuppressionOuverte(false);
        setTacheASupprimer(null);
      },
    });
  };

  // Annuler la suppression
  const handleAnnulerSuppression = () => {
    if (isPending) return;

    setSuppressionOuverte(false);
    setTacheASupprimer(null);
  };

  // Voir les détails d'une tâche
  const handleVoir = (tache) => {
    navigate(`/taches/${tache._id}`);
  };

  // Récupérer les tâches filtrées
  const {
    data: taches,
    isLoading: chargementTaches,
    isError: erreurTaches,
    error: messageErreurTaches,
  } = UseGetTaches(filtres);

  // Récupérer les projets
  const { data: projets } = useProjets();

  // Récupérer les stagiaires
  const { data: stagiaires } = UseStagiaires();

  if (chargementTaches) {
    return <Spinner label="En cours de chargement..." />;
  }

  if (erreurTaches) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement des tâches :{" "}
        {messageErreurTaches?.message}
      </p>
    );
  }

  const aucuneTache = (taches || []).length === 0;

  const messageVide = aucuneTache
    ? "Aucun résultat trouvé."
    : "Aucune tâche enregistrée";

  const descriptionVide = aucuneTache
    ? "Essayez de modifier votre recherche ou vos filtres."
    : "Les tâches ajoutées apparaîtront ici.";

  return (
    <div className="space-y-6 font-sans">
      {/* Filtres */}
      <TachesFiltres
        projets={projets || []}
        stagiaires={stagiaires || []}
        filtres={filtres}
        onChange={handleChangeFiltre}
        onReset={handleResetFiltres}
      />

      {/* Bouton d'ajout */}
      <div className="flex justify-end">
        <Button onClick={handleAjouter}>
          <FiPlus size={18} />
          Ajouter une tâche
        </Button>
      </div>

      {/* Tableau des tâches */}
      <TachesTableau
        emptyMessage={messageVide}
        emptyDescription={descriptionVide}
        taches={taches || []}
        loading={chargementTaches}
        onModifier={handleModifier}
        onSupprimer={handleSupprimer}
        onVoir={handleVoir}
      />

      {/* Formulaire d'ajout ou de modification */}
      {formulaireOuvert && (
        tacheSelectionnee ? (
          <TacheEditForm
            id={tacheSelectionnee._id}
            onCancel={handleFermerFormulaire}
          />
        ) : (
          <TacheCreateForm
            onCancel={handleFermerFormulaire}
          />
        )
      )}

      {/* Confirmation de suppression */}
      <TacheDeleteModal
        isOpen={suppressionOuverte}
        onClose={handleAnnulerSuppression}
        onConfirm={handleConfirmerSuppression}
        tache={tacheASupprimer}
        isLoading={isPending}
      />
    </div>
  );
}

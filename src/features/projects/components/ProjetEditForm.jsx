
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, Spinner, Modal } from "../../../design-system";

import ProjetForm from "./ProjetForm";

import useProjetById from "../hooks/usegetProjetById";
import useUpdateProjet from "../hooks/useUpdateProjet";

import UseStagiaires from "../../stagaires/hooks/UseGetStagiaires";

import { projetModifierSchema } from "../schemas/projetModifierSchema";
import { projetAjoutDefaultValues } from "../schemas/projetAjoutDefaultValues";

export default function ProjetEditForm({ id, onCancel }) {
  const [confirmationOuverte, setConfirmationOuverte] = useState(false);
  const [donneesEnAttente, setDonneesEnAttente] = useState(null);

  // Récupérer les informations du projet
  const {
    data: projet,
    isLoading,
    isError,
    error,
  } = useProjetById(id);

  // Récupérer la liste des stagiaires
  const {
    data: stagiaires = [],
    isLoading: chargementStagiaires,
  } = UseStagiaires();

  // Hook de modification
  const { mutate, isPending } = useUpdateProjet();

  // Initialiser le formulaire
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projetModifierSchema),
    defaultValues: projetAjoutDefaultValues,
  });

  // Préremplir le formulaire avec les données du projet
  useEffect(() => {
    if (projet) {
      reset({
        titre: projet.titre || "",
        description: projet.description || "",
        dateDebut: projet.dateDebut?.slice(0, 10) || "",
        dateLimite: projet.dateLimite?.slice(0, 10) || "",
        stagiaires: (projet.stagiaires || []).map((stagiaire) =>
          typeof stagiaire === "string"
            ? stagiaire
            : stagiaire._id
        ),
      });
    }
  }, [projet, reset]);

  // Ouvrir la confirmation après validation du formulaire
  const handleModifier = (data) => {
    setDonneesEnAttente(data);
    setConfirmationOuverte(true);
  };

  // Confirmer la modification
  const confirmerModification = () => {
    if (!donneesEnAttente) return;

    mutate(
      {
        id,
        projetData: donneesEnAttente,
      },
      {
        onSuccess: () => {
          setConfirmationOuverte(false);
          setDonneesEnAttente(null);
          onCancel();
        },
      }
    );
  };

  // Annuler la confirmation
  const annulerModification = () => {
    if (isPending) return;

    setConfirmationOuverte(false);
    setDonneesEnAttente(null);
  };

  // Fermer le formulaire
  const fermerFormulaire = () => {
    if (isPending) return;

    onCancel();
  };

  // Chargement
  if (isLoading || chargementStagiaires) {
    return <Spinner label="Chargement du projet..." />;
  }

  // Erreur
  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement du projet : {error?.message}
      </p>
    );
  }

  // Projet introuvable
  if (!projet) {
    return (
      <p className="text-dim">
        Projet introuvable.
      </p>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit(handleModifier)} noValidate>
        <ProjetForm
          isOpen={true}
          onCancel={fermerFormulaire}
          register={register}
          errors={errors}
          stagiaires={stagiaires}
          isLoading={isPending}
          mode="modification"
        />
      </form>

      {/* Fenêtre de confirmation */}
      <Modal
        isOpen={confirmationOuverte}
        onClose={annulerModification}
        title="Confirmer les modifications"
      >
        <div className="space-y-5">
          <p className="text-sm text-dim">
            Voulez-vous vraiment enregistrer les modifications de ce projet ?
          </p>

          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={annulerModification}
              disabled={isPending}
            >
              Annuler
            </Button>

            <Button
              type="button"
              onClick={confirmerModification}
              disabled={isPending}
              isloading={isPending}
            >
              Confirmer
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}

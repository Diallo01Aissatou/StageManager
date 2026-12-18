
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, Spinner, Modal } from "../../../design-system";

import TacheForm from "./TacheForm";

import UseGetTacheById from "../hooks/UseGetTacheById";
import UseUpdateTache from "../hooks/UseUpdateTache";

import useProjets from "../../projects/hooks/useProjets";
import UseStagiaires from "../../stagaires/hooks/UseGetStagiaires";

import { tacheSchema } from "../schemas/tacheSchema";
import { tacheDefaultValues } from "../schemas/tacheDefaultValues";

export default function TacheEditForm({ id, onCancel }) {
  const [confirmationOuverte, setConfirmationOuverte] = useState(false);
  const [donneesEnAttente, setDonneesEnAttente] = useState(null);

  // Récupérer la tâche
  const {
    data: tache,
    isLoading,
    isError,
    error,
  } = UseGetTacheById(id);

  // Récupérer les projets
  const {
    data: projets = [],
    isLoading: chargementProjets,
  } = useProjets();

  // Récupérer les stagiaires
  const {
    data: stagiaires = [],
    isLoading: chargementStagiaires,
  } = UseStagiaires();

  // Hook de modification
  const { mutate, isPending } = UseUpdateTache();

  // Initialiser le formulaire
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tacheSchema),
    defaultValues: tacheDefaultValues,
  });

  // Préremplir le formulaire avec les données de la tâche
  useEffect(() => {
    if (tache) {
      reset({
        titre: tache.titre || "",
        description: tache.description || "",
        echeance: tache.echeance?.slice(0, 10) || "",
        statut: tache.statut || "A_FAIRE",

        projet:
          typeof tache.projet === "string"
            ? tache.projet
            : tache.projet?._id || "",

        stagiaire:
          typeof tache.stagiaire === "string"
            ? tache.stagiaire
            : tache.stagiaire?._id || "",
      });
    }
  }, [tache, reset]);

  // Préparer les données et ouvrir la confirmation
  const handleModifier = (data) => {
    const donneesTache = {
      ...data,
      echeance: data.echeance || undefined,
      stagiaire: data.stagiaire || null,
    };

    setDonneesEnAttente(donneesTache);
    setConfirmationOuverte(true);
  };

  // Confirmer la modification
  const confirmerModification = () => {
    if (!donneesEnAttente) return;

    mutate(
      {
        id,
        data: donneesEnAttente,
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

  if (isLoading || chargementProjets || chargementStagiaires) {
    return <Spinner label="Chargement de la tâche..." />;
  }

  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement de la tâche : {error?.message}
      </p>
    );
  }

  if (!tache) {
    return (
      <p className="text-dim">
        Tâche introuvable.
      </p>
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit(handleModifier)} noValidate>
        <TacheForm
          isOpen={true}
          onCancel={fermerFormulaire}
          register={register}
          errors={errors}
          projets={projets}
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
            Voulez-vous vraiment enregistrer les modifications de cette tâche ?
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

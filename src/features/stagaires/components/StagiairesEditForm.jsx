
import { useState } from "react";
import StagiaireForm from "./StagiaireForm";
import { stagiaireModifierSchema } from "../schemas/StagiaireModifierSchema";
import useUpdateStagiaire from "../hooks/useUpdateStagiaire";
import { Modal } from "../../../design-system";

export default function StagiaireUpdate({ stagiaire, onCancel }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(null);

  const { mutate, isPending } = useUpdateStagiaire();

  const defaultValues = {
    nom: stagiaire.nom || "",
    prenom: stagiaire.prenom || "",
    email: stagiaire.email || "",
    telephone: stagiaire.telephone || "",
    dateDebut: stagiaire.dateDebut?.slice(0, 10) || "",
    dateFin: stagiaire.dateFin?.slice(0, 10) || "",
    domaineFormation: stagiaire.domaineFormation || "",
    statut: stagiaire.statut || "ACTIF",
  };

  function handleModifier(data) {
    setFormData(data);
    setIsOpen(true);
  }

  function handleConfirmer() {
    mutate(
      {
        id: stagiaire._id,
        data: formData,
      },
      {
        onSuccess: () => {
          setIsOpen(false);
          setFormData(null);
        },
      }
    );
  }

  function handleAnnuler() {
    setIsOpen(false);
    setFormData(null);
  }

  return (
    <>
      <StagiaireForm
        onSubmit={handleModifier}
        onCancel={onCancel}
        isLoading={isPending}
        schema={stagiaireModifierSchema}
        defaultValues={defaultValues}
        isEditing={true}
         mode="modification"
      />

      <Modal
        isOpen={isOpen}
        onClose={handleAnnuler}
        title="Confirmer les modifications"
      >
        <div className="space-y-5">
          <p className="text-sm text-dim">
            Voulez-vous vraiment enregistrer les modifications apportées
            au stagiaire{" "}
            <strong className="text-txt">
              {stagiaire.prenom} {stagiaire.nom}
            </strong>{" "}
            ?
          </p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleAnnuler}
              disabled={isPending}
              className="cursor-pointer rounded-lg border border-bordure-champ bg-panneau px-4 py-2 text-sm text-txt hover:bg-panneau2"
            >
              Annuler
            </button>

            <button
              type="button"
              onClick={handleConfirmer}
              disabled={isPending}
              className="cursor-pointer rounded-lg bg-p3 px-4 py-2 text-sm text-white hover:bg-phase-preparation disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Modification..." : "Confirmer"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

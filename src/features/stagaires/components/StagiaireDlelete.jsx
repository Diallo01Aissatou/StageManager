
import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Modal } from "../../../design-system";
import useDeleteStagiaire from "../hooks/useDeleteStagiare";

export default function StagiaireDelete({ stagiaire }) {
  const [isOpen, setIsOpen] = useState(false);

  const { mutate, isPending } = useDeleteStagiaire();

  function handleSupprimer() {
    mutate(stagiaire._id, {
      onSuccess: () => {
        setIsOpen(false);
      },
    });
  }

  return (
    <>
      <button
        type="button"
        title="Supprimer"
        onClick={() => setIsOpen(true)}
        disabled={isPending}
        className="cursor-pointer text-dim transition-colors hover:text-alerte"
      >
        <FiTrash2 size={18} />
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirmer la suppression"
      >
        <div className="space-y-5">
          <p className="text-sm text-dim">
            Voulez-vous vraiment supprimer le stagiaire{" "}
            <strong className="text-txt">
              {stagiaire.prenom} {stagiaire.nom}
            </strong>{" "}
            ? 
            <br />
            Cette action est irréversible.
          </p>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              disabled={isPending}
              className="cursor-pointer rounded-lg border border-bordure-champ bg-panneau px-4 py-2 text-sm text-txt hover:bg-panneau2"
            >
              Annuler
            </button>

            <button
              type="button"
              onClick={handleSupprimer}
              disabled={isPending}
              className="cursor-pointer rounded-lg bg-marque px-4 py-2 text-sm text-white hover:bg-marque-fonce disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? "Suppression..." : "Confirmer"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}

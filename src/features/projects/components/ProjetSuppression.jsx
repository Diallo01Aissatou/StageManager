
import { Modal } from "../../../design-system";
import useDeleteProjet from "../hooks/useDeleteProjet";

export default function ProjetSuppression({
  projet,
  isOpen,
  onClose,
}) {
  const { mutate: supprimerProjet, isPending } = useDeleteProjet();

  const handleConfirmerSuppression = () => {
    if (!projet) return;

    supprimerProjet(projet._id, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmer la suppression"
    >
      <div className="space-y-4">
        <p className="text-sm text-dim">
          Voulez-vous vraiment supprimer le projet{" "}
          <span className="font-semibold text-txt">
            {projet?.titre}
          </span>
          ? Cette action est irréversible.
        </p>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="cursor-pointer rounded-lg border border-bordure-champ bg-panneau px-4 py-2 text-sm font-medium text-txt hover:bg-panneau2 disabled:opacity-50"
          >
            Annuler
          </button>

          <button
            type="button"
            onClick={handleConfirmerSuppression}
            disabled={isPending}
            className="cursor-pointer rounded-lg bg-marque px-4 py-2 text-sm font-medium text-white hover:bg-marque-fonce disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Suppression..." : "Confirmer"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

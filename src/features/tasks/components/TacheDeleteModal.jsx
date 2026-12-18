import { Button, Modal } from "../../../design-system";

export default function TacheDeleteModal({
  isOpen,
  onClose,
  onConfirm,
  tache,
  isLoading = false,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirmer la suppression"
    >
      <div className="space-y-5">
        <p className="text-sm text-dim">
          Voulez-vous vraiment supprimer la tâche
          <strong className="text-txt"> {tache?.titre}</strong> ?
          Cette action est irréversible.
        </p>

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            Annuler
          </Button>

          <Button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            isloading={isLoading}
            className="bg-marque hover:bg-marque-fonce"
          >
            Confirmer
          </Button>
        </div>
      </div>
    </Modal>
  );
}
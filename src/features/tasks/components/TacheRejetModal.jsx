
import { useState } from "react";
import { Button, Modal, Textarea } from "../../../design-system";

export default function TacheRejetModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}) {
  const [motif, setMotif] = useState("");

  const handleClose = () => {
    setMotif("");
    onClose();
  };

  const handleConfirm = () => {
    if (!motif.trim()) return;

    onConfirm(motif.trim());
    setMotif("");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Rejeter la soumission"
    >
      <div className="space-y-5">
        <p className="text-sm text-dim">
          Expliquez pourquoi le travail est rejeté.
          Le stagiaire devra effectuer les corrections nécessaires.
        </p>

        <Textarea
          label="Motif du rejet"
          placeholder="Saisissez le motif du rejet..."
          value={motif}
          onChange={(e) => setMotif(e.target.value)}
          rows={4}
        />

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            Annuler
          </Button>

          <Button
            type="button"
            onClick={handleConfirm}
            disabled={isLoading || !motif.trim()}
            isloading={isLoading}
            className="bg-marque hover:bg-marque-fonce"
          >
            Confirmer le rejet
          </Button>
        </div>
      </div>
    </Modal>
  );
}

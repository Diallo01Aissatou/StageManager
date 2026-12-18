import {
  Input,
  Textarea,
  Select,
  Card,
  Button,
  Modal,
} from "../../../design-system";

import { FiPlus, FiX } from "react-icons/fi";

export default function TacheForm({
  register,
  errors = {},
  projets = [],
  stagiaires = [],
  isLoading = false,
  mode = "creation",
  isOpen = false,
  onCancel,
}) {
  const projetsOptions = projets.map((projet) => ({
    value: projet._id,
    label: projet.titre,
  }));

  const stagiairesOptions = stagiaires.map((stagiaire) => ({
    value: stagiaire._id,
    label: `${stagiaire.prenom} ${stagiaire.nom}`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={
        mode === "modification"
          ? "Modifier une tâche"
          : "Créer une tâche"
      }
      size="xl"
    >
      <Card className="border-0 p-0 shadow-none">
        <p className="mb-5 text-sm text-dim">
          {mode === "modification"
            ? "Modifiez les informations de cette tâche."
            : "Renseignez les informations et affectez la tâche."}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Input
            label="Titre de la tâche"
            placeholder="Entrez le titre de la tâche"
            error={errors.titre?.message}
            disabled={isLoading}
            {...register("titre")}
          />

          <Select
            label="Projet"
            placeholder="Sélectionner un projet"
            options={projetsOptions}
            error={errors.projet?.message}
            disabled={isLoading}
            {...register("projet")}
          />

          <Select
            label="Stagiaire affecté"
            placeholder="Sélectionner un stagiaire"
            options={stagiairesOptions}
            error={errors.stagiaire?.message}
            disabled={isLoading}
            {...register("stagiaire")}
          />

          <div className="md:col-span-2">
            <Textarea
              label="Description"
              placeholder="Précisez les attentes et les livrables..."
              error={errors.description?.message}
              disabled={isLoading}
              {...register("description")}
            />
          </div>

          <Input
            label="Échéance"
            type="date"
            error={errors.echeance?.message}
            disabled={isLoading}
            {...register("echeance")}
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            <FiX size={18} />
            Annuler
          </Button>

          <Button
            type="submit"
            isloading={isLoading}
            disabled={isLoading}
          >
            <FiPlus size={18} />
            {mode === "modification"
              ? "Enregistrer les modifications"
              : "Créer la tâche"}
          </Button>
        </div>
      </Card>
    </Modal>
  );
}
import {
  Input,
  Textarea,
  Checkbox,
  Card,
  Button,
  Modal,
} from "../../../design-system";

import { FiPlus, FiX } from "react-icons/fi";

export default function ProjetForm({
  register,
  errors = {},
  stagiaires = [],
  isLoading = false,
  mode = "creation",
  isOpen = false,
  onCancel,
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title={
        mode === "modification"
          ? "Modifier un projet"
          : "Créer un projet"
      }
      size="xl"
    >
      <Card className="border-0 p-0 shadow-none">
        <p className="mb-6 text-sm text-dim">
          {mode === "modification"
            ? "Modifiez les informations de ce projet."
            : "Renseignez les informations et affectez le projet."}
        </p>

        <div className="space-y-5">
          <Input
            label="Titre du projet"
            placeholder="Entrez le titre du projet"
            error={errors.titre?.message}
            disabled={isLoading}
            {...register("titre")}
          />

          <Textarea
            label="Description"
            placeholder="Décrivez le projet..."
            error={errors.description?.message}
            disabled={isLoading}
            {...register("description")}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="Date de début"
              type="date"
              error={errors.dateDebut?.message}
              disabled={isLoading}
              {...register("dateDebut")}
            />

            <Input
              label="Date limite"
              type="date"
              error={errors.dateLimite?.message}
              disabled={isLoading}
              {...register("dateLimite")}
            />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-medium text-txt">
              Affecter des stagiaires
            </h3>

            {stagiaires.length === 0 ? (
              <p className="text-sm text-dim">
                Aucun stagiaire disponible.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-3 rounded-lg border border-ligne bg-panneau2/40 p-4 md:grid-cols-2">
                {stagiaires.map((stagiaire) => (
                  <Checkbox
                    key={stagiaire._id}
                    id={`stagiaire-${stagiaire._id}`}
                    label={`${stagiaire.prenom} ${stagiaire.nom}`}
                    value={stagiaire._id}
                    disabled={isLoading}
                    {...register("stagiaires")}
                  />
                ))}
              </div>
            )}

            {errors.stagiaires?.message && (
              <p className="mt-2 text-sm text-alerte">
                {errors.stagiaires.message}
              </p>
            )}
          </div>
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
              : "Créer le projet"}
          </Button>
        </div>
      </Card>
    </Modal>
  );
}
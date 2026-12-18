import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff, FiPlus } from "react-icons/fi";

import { Input, Select, Button, Modal } from "../../../design-system";
import { stagiaireAjoutDefaultValues } from "../schemas/stagiaireAjoutDefaultValues";

export default function StagiaireForm({
  onSubmit,
  onCancel,
  isLoading,
  schema,
  defaultValues,
  isEditing = false,
  mode = "creation",
}) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: defaultValues ?? stagiaireAjoutDefaultValues,
  });

  return (
    <Modal
      isOpen={true}
      onClose={onCancel}
      title={
        mode === "modification"
          ? "Modifier un stagiaire"
          : "Ajouter un stagiaire"
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="space-y-5">

          <p className="text-sm text-dim">
            {mode === "modification"
              ? "Modifiez les informations de ce stagiaire."
              : "Renseignez les informations du nouveau stagiaire."}
          </p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Input
              label="*Nom"
              placeholder="Entrez le nom"
              error={errors.nom?.message}
              {...register("nom")}
            />

            <Input
              label="*Prénom"
              placeholder="Entrez le prénom"
              error={errors.prenom?.message}
              {...register("prenom")}
            />

            <Input
              label="*Email"
              type="email"
              placeholder="exemple@email.com"
              error={errors.email?.message}
              {...register("email")}
            />

            {!isEditing && (
              <Input
                label="*Mot de passe"
                type={showPassword ? "text" : "password"}
                placeholder="Au moins 6 caractères"
                rightIcon={
                  showPassword ? (
                    <FiEye size={16} />
                  ) : (
                    <FiEyeOff size={16} />
                  )
                }
                rightIconLabel={
                  showPassword
                    ? "Masquer le mot de passe"
                    : "Afficher le mot de passe"
                }
                onRightIconClick={() =>
                  setShowPassword(!showPassword)
                }
                error={errors.password?.message}
                {...register("password")}
              />
            )}

            <Input
              label="*Téléphone"
              type="tel"
              placeholder="+224 ..."
              error={errors.telephone?.message}
              {...register("telephone")}
            />

            <Input
              label="*Date de début du stage"
              type="date"
              error={errors.dateDebut?.message}
              {...register("dateDebut")}
            />

            <Input
              label="*Date de fin du stage"
              type="date"
              error={errors.dateFin?.message}
              {...register("dateFin")}
            />

            <Input
              label="*Domaine de formation"
              placeholder="Ex : Développement Web"
              error={errors.domaineFormation?.message}
              {...register("domaineFormation")}
            />

            <Select
              label="*Statut"
              options={[
                { value: "ACTIF", label: "Actif" },
                { value: "TERMINE", label: "Terminé" },
                { value: "SUSPENDU", label: "Suspendu" },
              ]}
              error={errors.statut?.message}
              {...register("statut")}
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-ligne pt-5">
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isLoading}
            >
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
                : "Créer le stagiaire"}
            </Button>
          </div>

        </div>
      </form>
    </Modal>
  );
}

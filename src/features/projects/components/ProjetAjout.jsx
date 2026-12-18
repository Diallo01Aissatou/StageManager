
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import ProjetForm from "./ProjetForm";

import { projetAjoutSchema } from "../schemas/projetAjoutSchema";
import { projetAjoutDefaultValues } from "../schemas/projetAjoutDefaultValues";

import useCreateProjet from "../hooks/useCreateProjet";
import UseStagiaires from "../../stagaires/hooks/UseGetStagiaires";

export default function ProjetAjout({ onCancel }) {
  // Récupérer les stagiaires
  const {
    data: stagiaires = [],
    isLoading: chargementStagiaires,
  } = UseStagiaires();

  // Hook de création
  const { mutate, isPending } = useCreateProjet();

  // Initialiser le formulaire
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projetAjoutSchema),
    defaultValues: projetAjoutDefaultValues,
  });

  // Fermer le formulaire
  const fermerFormulaire = () => {
    if (isPending) return;

    onCancel();
  };

  // Ajouter un projet
  function handleAjouter(data) {
    mutate(data, {
      onSuccess: () => {
        onCancel();
      },
    });
  }

  return (
    <form onSubmit={handleSubmit(handleAjouter)}>
      <ProjetForm
        isOpen={true}
        onCancel={fermerFormulaire}
        register={register}
        errors={errors}
        stagiaires={stagiaires}
        isLoading={isPending || chargementStagiaires}
        mode="creation"
      />
    </form>
  );
}

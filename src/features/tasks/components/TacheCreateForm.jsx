
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Spinner } from "../../../design-system";

import TacheForm from "./TacheForm";

import { tacheSchema } from "../schemas/tacheSchema";
import { tacheDefaultValues } from "../schemas/tacheDefaultValues";

import UseCreateTache from "../hooks/UseCreateTache";
import useProjets from "../../projects/hooks/useProjets";
import UseStagiaires from "../../stagaires/hooks/UseGetStagiaires";

export default function TacheCreateForm({ onCancel }) {
  const {
    data: projets = [],
    isLoading: chargementProjets,
  } = useProjets();

  const {
    data: stagiaires = [],
    isLoading: chargementStagiaires,
  } = UseStagiaires();

  const {
    mutate: creerTache,
    isPending: creationEnCours,
  } = UseCreateTache();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(tacheSchema),
    defaultValues: tacheDefaultValues,
  });

  // Fermer le formulaire
  const fermerFormulaire = () => {
    if (creationEnCours) return;

    onCancel();
  };

  // Ajouter une tâche
  const onSubmit = (data) => {
    const donnees = {
      ...data,
      echeance: data.echeance || undefined,
      stagiaire: data.stagiaire || null,
    };

    creerTache(donnees, {
      onSuccess: () => {
        reset(tacheDefaultValues);
        onCancel();
      },
    });
  };

  if (chargementProjets || chargementStagiaires) {
    return <Spinner label="En cours de chargement..." />;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TacheForm
        isOpen={true}
        onCancel={fermerFormulaire}
        register={register}
        errors={errors}
        projets={projets}
        stagiaires={stagiaires}
        isLoading={creationEnCours}
        mode="creation"
      />
    </form>
  );
}

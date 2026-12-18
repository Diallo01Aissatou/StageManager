import { stagiaireSchema } from "../schemas/StagiairesSchemas";
import StagiaireForm from "./StagiaireForm";
import useCreateStagiaire from "../hooks/useCreateStagiaire";
import { stagiaireAjoutDefaultValues } from "../schemas/stagiaireAjoutDefaultValues";

export default function StagiaireAjout({ onCancel }) {
  const { mutate, isPending } = useCreateStagiaire();

  function handleAjouter(formData) {
    mutate(formData);
  }

  return (
  <StagiaireForm
  onSubmit={handleAjouter}
  onCancel={onCancel}
  isLoading={isPending}
  schema={stagiaireSchema}
  defaultValues={stagiaireAjoutDefaultValues}
  isEditing={false}
   mode="creation"
/>
  );
}

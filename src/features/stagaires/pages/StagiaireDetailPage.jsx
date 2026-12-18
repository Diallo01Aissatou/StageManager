import { useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

import { Button, Spinner } from "../../../design-system";
import UseGetStagiaireById from "../hooks/UseGetStagiaireById";
import StagiaireDetail from "../components/StagiaireDetail";

export default function StagiaireDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: stagiaire,
    isLoading,
    isError,
    error,
  } = UseGetStagiaireById(id);

  if (isLoading) {
    return <Spinner label="Chargement des informations du stagiaire..." />;
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <p className="text-alerte">
          Erreur lors du chargement : {error.message}
        </p>

        <Button onClick={() => navigate("/stagiaires")}>
          Retour à la liste
        </Button>
      </div>
    );
  }

  if (!stagiaire) {
    return (
      <div className="space-y-4">
        <p className="text-dim">
          Aucun stagiaire trouvé.
        </p>

        <Button onClick={() => navigate("/stagiaires")}>
          Retour à la liste
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 font-sans">
      <Button
        type="button"
        variant="secondary"
        onClick={() => navigate("/stagiaires")}
      >
        <FiArrowLeft size={18} />
        Retour
      </Button>

      <StagiaireDetail stagiaire={stagiaire} />
    </div>
  );
}
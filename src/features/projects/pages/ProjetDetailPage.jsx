import { useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

import { Button, Spinner } from "../../../design-system";
import useProjetById from "../hooks/usegetProjetById";
import ProjetDetail from "../components/ProjetDetail";

export default function ProjetDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: projet,
    isLoading,
    isError,
    error,
  } = useProjetById(id);

  if (isLoading) {
    return <Spinner label="Chargement du projet..." />;
  }

  if (isError) {
    return (
      <div className="space-y-4 font-sans">
        <p className="text-alerte">
          Erreur lors du chargement du projet : {error.message}
        </p>

        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate("/projets")}
        >
          <FiArrowLeft size={18} />
          Retour aux projets
        </Button>
      </div>
    );
  }

  if (!projet) {
    return (
      <div className="space-y-4">
        <p className="text-dim">
          Projet introuvable.
        </p>

        <Button
          type="button"
          variant="secondary"
          onClick={() => navigate("/projets")}
        >
          <FiArrowLeft size={18} />
          Retour aux projets
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Button
        type="button"
        variant="secondary"
        onClick={() => navigate(-1)}
      >
        <FiArrowLeft size={18} />
        Retour aux projets
      </Button>

      <ProjetDetail projet={projet} />
    </div>
  );
}
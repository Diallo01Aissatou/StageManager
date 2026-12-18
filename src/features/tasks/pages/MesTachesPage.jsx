import {useNavigate, useSearchParams } from "react-router-dom";
import { Spinner } from "../../../design-system";
import UseGetTaches from "../hooks/UseGetTaches";
import MesTachesTableau from "../components/MesTachesTableau";

export default function MesTachesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  

  const projetId = searchParams.get("projet");
  const filtres = projetId ? { projet: projetId } : {};

  const {
    data: taches,
    isLoading,
    isError,
    error,
  } = UseGetTaches(filtres);

  const tachesDuProjet = projetId
    ? (taches || []).filter((tache) => {
        const tacheProjetId =
          typeof tache.projet === "object" ? tache.projet?._id : tache.projet;

        return String(tacheProjetId) === String(projetId);
      })
    : taches || [];

  const handleVoirDetail = (tache) => {
    navigate(`/taches/${tache._id}`);
  };

  if (isLoading) {
    return <Spinner label="Chargement de mes tâches..." />;
  }

  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement de mes tâches : {error.message}
      </p>
    );
  }

  return (
    <div className="w-full max-w-none space-y-6 font-sans text-txt">
      <div>
        <h1 className="text-xl font-semibold text-txt">
          Mes tâches
        </h1>

        <p className="mt-2 text-sm text-dim">
          Consultez les tâches qui vous sont affectées.
        </p>
      </div>

      <MesTachesTableau
        taches={tachesDuProjet}
        loading={isLoading}
        onVoirDetail={handleVoirDetail}
      />
    </div>
  );
}
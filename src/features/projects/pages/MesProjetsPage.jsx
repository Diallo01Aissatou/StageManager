import { useNavigate } from "react-router-dom";

import { Spinner } from "../../../design-system";
import useProjets from "../hooks/useProjets";
import MesProjetsCard from "../components/MesProjetsCard";

export default function MesProjetsPage() {
  const navigate = useNavigate();

  const {
    data: projets,
    isLoading,
    isError,
    error,
  } = useProjets();

  console.log("Projets stagiaire", projets)

  const handleVoirTaches = (projet) => {
    navigate(`/taches?projet=${projet._id}`);
  };

  const handleVoirDetail = (projet) => {
    navigate(`/projets/${projet._id}`);
  };

  if (isLoading) {
    return <Spinner label="Chargement de mes projets..." />
  }

  if (isError) {
    return (
      <p className="text-alerte">
        Erreur lors du chargement de mes projets : {error.message}
      </p>
    );
  }

  return (
    <div className="space-y-6 font-sans text-txt">
      <div>
        <h1 className="text-xl font-semibold text-txt">
          Mes projets
        </h1>

        <p className="mt-2 text-sm text-dim">
          Projets auxquels vous êtes affecté(e).
        </p>
      </div>

      {projets?.length === 0 ? (
        <div className="rounded-lg border border-ligne bg-panneau p-8 text-center">
          <p className="font-medium text-txt">
            Aucun projet affecté
          </p>

          <p className="mt-1 text-sm text-dim">
            Les projets qui vous seront affectés apparaîtront ici.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projets?.map((projet) => (
            <MesProjetsCard
              key={projet._id}
              projet={projet}
              onVoirDetail={handleVoirDetail}
              onVoirTaches={handleVoirTaches}
            />
          ))}
        </div>
      )}
    </div>
  );
}
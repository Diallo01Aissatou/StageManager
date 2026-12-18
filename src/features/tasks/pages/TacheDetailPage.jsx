import UseValiderTache from "../hooks/UseValiderTache";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Spinner } from "../../../design-system";
import { FiArrowLeft } from "react-icons/fi";
import UseUpdateTacheStatus from "../hooks/UseUpdateTacheStatus";
import UseGetTacheById from "../hooks/UseGetTacheById";
import TacheDetail from "../components/TacheDetail";
import useAuthStore from "../../../core/stores/authStores";
import UseSoumettreTache from "../hooks/UseSoumettreTache";
import UseRejeterTache from "../hooks/UseRejeterTache";
import UseAddCommentaire from "../hooks/UseAddCommentaire";
export default function TacheDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: tache,
    isLoading,
    isError,
    error,
  } = UseGetTacheById(id);

  const {
  mutate: modifierStatut,
  isPending: modificationEnCours,
} = UseUpdateTacheStatus();
const {
  mutate: soumettreTache,
  isPending: soumissionEnCours,
} = UseSoumettreTache();

const handleSoumettre = () => {
  soumettreTache({
    id: tache._id,
    data: {},
  });
};

const {
  mutate: validerTravail,
  isPending: validationEnCours,
} = UseValiderTache();


const {
  mutate: addCommentaire,
  isPending: commentaireEnCours,
} = UseAddCommentaire();
const handleValider = () => {
  validerTravail({
    id: tache._id,
    data: {},
  });
};
const {
  mutate: rejeterTravail,
  isPending: rejetEnCours,
} = UseRejeterTache();
const utilisateur = useAuthStore((state) => state.user);
const estAdmin = utilisateur?.role === "ADMIN";

  if (isLoading) {
    return <Spinner label="Chargement de la tâche..." />;
  }

  if (isError) {
    return (
      <div className="space-y-4">
        <p className="text-alerte">
          Erreur lors du chargement de la tâche : {error.message}
        </p>

        <Button variant="secondary" onClick={() => navigate("/taches")}>
          <FiArrowLeft size={18} />
          Retour
        </Button>
      </div>
    );
  }

  if (!tache) {
    return <p className="text-dim">Tâche introuvable.</p>;
  }

const handleChangerStatut = (statut) => {
  modifierStatut({
    id: tache._id,
    statut,
  });
};

const handleRejeter = (motif) => {
  rejeterTravail({
    id: tache._id,
    motif,
  });
};

const handleAddCommentaire = (texte) => {
  addCommentaire({
    id: tache._id,
    texte,
  });
};
  return (
    <div className="space-y-6 font-sans">
      <Button
        type="button"
        variant="secondary"
        onClick={() => navigate("/taches")}
      >
        <FiArrowLeft size={18} />
        Retour
      </Button>

     <TacheDetail
  tache={tache}
  onChangerStatut={handleChangerStatut}
  modificationEnCours={modificationEnCours}
   estAdmin={estAdmin}
    onSoumettre={handleSoumettre}
  soumissionEnCours={soumissionEnCours}
   onValider={handleValider}
  validationEnCours={validationEnCours}
   onRejeter={handleRejeter}
  rejetEnCours={rejetEnCours}
  onAjouterCommentaire={handleAddCommentaire}
  commentaireEnCours={commentaireEnCours}
/>
    </div>
  );
}


import { useState } from "react";
import {
  FiInfo,
  FiCalendar,
  FiFolder,
  FiUser,
  FiRefreshCw,
  FiMessageCircle,
  FiSend,
  FiCheck,
  FiX,
  FiClock,
  FiFileText,
} from "react-icons/fi";

import { Button, Card, Textarea } from "../../../design-system";
import TacheRejetModal from "./TacheRejetModal";

export default function TacheDetail({
  tache,
  onChangerStatut,
  estAdmin,
  onSoumettre,
  soumissionEnCours,
  onValider,
  onRejeter,
  onAjouterCommentaire,
  commentaireEnCours = false,
  rejetEnCours = false,
  validationEnCours,
  modificationEnCours,
}) {
  const [rejetModalOuvert, setRejetModalOuvert] = useState(false);
  const [texteCommentaire, setTexteCommentaire] = useState("");

  const handleEnvoyerCommentaire = () => {
    if (!texteCommentaire.trim()) return;

    onAjouterCommentaire(texteCommentaire.trim());
    setTexteCommentaire("");
  };

  const formaterDate = (date) => {
    if (!date) return "Non définie";

    return new Date(date).toLocaleDateString("fr-FR");
  };

  return (
    <div className="space-y-6 font-serif">

      {/* PARTIE SUPÉRIEURE */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* COLONNE GAUCHE : INFORMATIONS DE LA TÂCHE */}
        <Card className="flex flex-col justify-between gap-6">

          <div>
            <div className="mb-5 flex items-center gap-2">
              <FiInfo className="text-info" size={20} />

              <h2 className="text-lg font-semibold text-txt">
                Informations de la tâche
              </h2>
            </div>

            <div className="space-y-5">

              <div>
                <p className="mb-1 text-sm text-dim">
                  Titre
                </p>

                <p className="font-medium text-txt">
                  {tache.titre}
                </p>
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <FiFileText className="text-faint" size={16} />

                  <p className="text-sm text-dim">
                    Description
                  </p>
                </div>

                <p className="text-sm text-txt">
                  {tache.description || "Aucune description"}
                </p>
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <FiRefreshCw className="text-faint" size={16} />

                  <p className="text-sm text-dim">
                    Statut actuel
                  </p>
                </div>

                <p className="font-medium text-txt">
                  {tache.statut}
                </p>
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <FiCalendar className="text-faint" size={16} />

                  <p className="text-sm text-dim">
                    Échéance
                  </p>
                </div>

                <p className="text-txt">
                  {formaterDate(tache.echeance)}
                </p>
              </div>

              {!estAdmin && tache.rejet?.motif && (
                <div className="rounded-lg border border-alerte/40 bg-alerte-doux p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <FiX className="text-alerte" />

                    <h3 className="font-semibold text-alerte">
                      Motif du rejet
                    </h3>
                  </div>

                  <p className="text-sm text-alerte">
                    {tache.rejet.motif}
                  </p>
                </div>
              )}

            </div>
          </div>

          {/* MODIFIER LE STATUT : ALIGNÉ À DROITE */}
          <div className="border-t border-ligne pt-5 flex justify-between">


            <div className="flex flex-wrap  gap-2">
              <Button
                type="button"
                variant={tache.statut === "A_FAIRE" ? "primary" : "secondary"}
                disabled={modificationEnCours || tache.statut === "A_FAIRE"}
                onClick={() => onChangerStatut("A_FAIRE")}
              >
                À faire
              </Button>

              <Button
                type="button"
                variant={tache.statut === "EN_COURS" ? "primary" : "secondary"}
                disabled={modificationEnCours || tache.statut === "EN_COURS"}
                onClick={() => onChangerStatut("EN_COURS")}
              >
                En cours
              </Button>
            </div>

            {/* ACTIONS ADMIN */}
            {estAdmin && tache.statut === "EN_ATTENTE_VALIDATION" && (
              <div className="mt-4 flex flex-wrap justify-end gap-2">
                <Button
                  type="button"
                  onClick={onValider}
                  disabled={validationEnCours}
                >
                  <FiCheck size={16} />
                  {validationEnCours ? "Validation..." : "Valider"}
                </Button>

                <Button
                  type="button"
                  variant="secondary"
                  disabled={rejetEnCours}
                  onClick={() => setRejetModalOuvert(true)}
                >
                  <FiX size={16} />
                  Rejeter
                </Button>
              </div>
            )}

            {/* ACTION STAGIAIRE */}
            {!estAdmin &&
              ["A_FAIRE", "EN_COURS"].includes(tache.statut) && (
                <div className="mt-4 flex justify-end">
                  <Button
                    type="button"
                    onClick={onSoumettre}
                    disabled={soumissionEnCours || modificationEnCours}
                  >
                    <FiSend size={16} />
                    {soumissionEnCours
                      ? "Soumission..."
                      : "Soumettre pour validation"}
                  </Button>
                </div>
              )}

          </div>
        </Card>

        {/* COLONNE DROITE : PROJET ET STAGIAIRE */}
        <div className="flex flex-col gap-6">

          {/* PROJET ASSOCIÉ */}
          <Card className="flex-1">
            <div className="mb-5 flex items-center gap-2">
              <FiFolder className="text-info" size={20} />

              <h2 className="text-lg font-semibold text-txt">
                Projet associé
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-1 text-sm text-dim">
                  Nom du projet
                </p>

                <p className="font-medium text-txt">
                  {tache.projet?.titre || "Aucun projet"}
                </p>
              </div>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <FiCalendar className="text-faint" size={16} />

                  <p className="text-sm text-dim">
                    Date limite
                  </p>
                </div>

                <p className="text-txt">
                  {formaterDate(tache.projet?.dateLimite)}
                </p>
              </div>
            </div>
          </Card>

          {/* STAGIAIRE AFFECTÉ */}
          <Card className="flex-1">
            <div className="mb-5 flex items-center gap-2">
              <FiUser className="text-info" size={20} />

              <h2 className="text-lg font-semibold text-txt">
                Stagiaire affecté
              </h2>
            </div>

            {tache.stagiaire ? (
              <div className="space-y-4">

                <div>
                  <p className="mb-1 text-sm text-dim">
                    Nom complet
                  </p>

                  <p className="font-medium text-txt">
                    {tache.stagiaire.prenom} {tache.stagiaire.nom}
                  </p>
                </div>

                <div>
                  <p className="mb-1 text-sm text-dim">
                    Adresse e-mail
                  </p>

                  <p className="break-all text-txt">
                    {tache.stagiaire.email}
                  </p>
                </div>

              </div>
            ) : (
              <p className="text-sm text-dim">
                Aucun stagiaire affecté.
              </p>
            )}
          </Card>

        </div>
      </div>

      {/* COMMENTAIRES : TOUTE LA LARGEUR */}
      <Card className="space-y-5">

        <div className="flex items-center gap-2">
          <FiMessageCircle className="text-info" size={20} />

          <h2 className="text-lg font-semibold text-txt">
            Commentaires
          </h2>
        </div>

        {tache.commentaires?.length > 0 ? (
          <div className="space-y-4">
            {tache.commentaires.map((commentaire) => (
              <div
                key={commentaire._id}
                className="rounded-lg border border-ligne bg-panneau2 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">

                  <p className="font-medium text-txt">
                    {commentaire.auteur?.prenom} {commentaire.auteur?.nom}
                  </p>

                  {commentaire.auteur?.role && (
                    <span className="rounded-full bg-info-doux px-3 py-1 text-xs font-medium text-info">
                      {commentaire.auteur.role}
                    </span>
                  )}

                </div>

                <p className="mt-2 text-sm text-dim">
                  {commentaire.texte}
                </p>

                <div className="mt-3 flex items-center gap-2 text-xs text-faint">
                  <FiClock size={13} />

                  {formaterDate(commentaire.date)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-dim">
            Aucun commentaire pour le moment.
          </p>
        )}

        {/* AJOUTER UN COMMENTAIRE */}
        <div className="border-t border-ligne pt-5">

          <Textarea
            label="Ajouter un commentaire"
            placeholder="Écrivez votre commentaire..."
            rows={3}
            value={texteCommentaire}
            onChange={(e) => setTexteCommentaire(e.target.value)}
          />

          <div className="mt-3 flex justify-end">
            <Button
              type="button"
              onClick={handleEnvoyerCommentaire}
              disabled={commentaireEnCours || !texteCommentaire.trim()}
              isloading={commentaireEnCours}
            >
              <FiSend size={16} />
              Envoyer
            </Button>
          </div>

        </div>
      </Card>

      {/* MODAL DE REJET */}
      <TacheRejetModal
        isOpen={rejetModalOuvert}
        onClose={() => setRejetModalOuvert(false)}
        onConfirm={(motif) => {
          onRejeter(motif);
          setRejetModalOuvert(false);
        }}
        isLoading={rejetEnCours}
      />

    </div>
  );
}

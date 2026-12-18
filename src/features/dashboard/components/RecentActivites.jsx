import {Card,EmptyState } from "../../../design-system"
import { FiFileText, FiCheckCircle, FiClock } from "react-icons/fi";

export default function RecentActivites({activites}) {
  
    if(!activites || activites.length ===0){
      return (
        <Card className="p-5">
             <EmptyState 
        title="Acune activité récente"
        description="Les dernières activités apparaîtront ici"
        />
        </Card>
      )  
    }
 return (
  <Card className="flex flex-col justify-center divide-y divide-ligne p-5 gap-6">
   <div  className=" flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-txt">Dernières activités et mises à jour</h2>
          <p className="text-sm text-dim">
            Suivi récent des soumission, commentaires et status de tâches.
          </p>
   </div>
    
   <div>
     {activites.map((activite) => {
      const Icon =
  activite.statut === "EN_ATTENTE_VALIDATION"
    ? FiClock
    : activite.statut === "TERMINE"
    ? FiCheckCircle
    : FiFileText;
        return (
 <div
  key={activite._id}
  className="flex items-center gap-4 bg-panneau py-4 first:pt-0 last:pb-0"
>
 <div className="flex w-full min-w-0 gap-5">
  <div
    className={`flex shrink-0 items-center justify-center rounded-full p-2 ${
      activite.statut === "TERMINE"
        ? "bg-ok-doux text-ok"
        : activite.statut === "REJETE"
          ? "bg-alerte-doux text-alerte"
          : "bg-vigilance-doux text-vigilance"
    }`}
  >
    <Icon size={18} />
  </div>

  <div className="flex-1 min-w-0">
    <p className="text-sm font-medium text-txt">
      {activite.message}
    </p>

    <p className="mt-1 text-xs text-dim">
      {new Date(activite.createdAt).toLocaleString("fr-FR")}
    </p>
  </div>

<div className="ml-auto shrink-0">
      {activite.statut && (
    <span
      className={`rounded-full px-3 py-1 text-xs shrink-0 font-medium ${
        activite.statut === "REJETE"
        ? "bg-alerte-doux text-alerte":
        activite.statut === "EN_ATTENTE_VALIDATION"
          ? "bg-vigilance-doux text-vigilance"
          : activite.statut === "TERMINE"
          
            ? "bg-ok-doux text-ok"
            : "bg-panneau2 text-dim"
      }`}
    >
      {activite.statut === "EN_ATTENTE_VALIDATION"
        ? "En attente de validation"
        : activite.statut === "TERMINE"
          ? "Terminé"
          : activite.statut}
    </span>
  )}
</div>
</div>
</div>
        );
    })}
   </div>
  </Card>
);
}

import { FiInbox } from "react-icons/fi";
import { cn } from "../../lib/cn";

export default function EmptyState({
  title = "Aucune donnée disponible",
  description = "Aucun élément à afficher pour le moment.",
  icon: Icon = FiInbox,
  action,
  className = "",
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-12 text-center text-txt",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-panneau2 text-dim">
        <Icon size={24} />
      </div>

      <h3 className="text-base font-semibold text-txt">
        {title}
      </h3>

      <p className="mt-1 max-w-sm text-sm text-dim">
        {description}
      </p>

      {action && (
        <div className="mt-4">
          {action}
        </div>
      )}
    </div>
  );
}

import { FiLoader } from "react-icons/fi";
import { cn } from "../../lib/cn";

export default function Spinner({
  size = "md",
  label,
  className = "",
}) {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  };

  return (
    <div
      role="status"
      aria-label={label || "Chargement en cours"}
      className={cn(
        "inline-flex items-center gap-2 text-info",
        className
      )}
    >
      <FiLoader
        className={cn(
          "animate-spin",
          sizes[size] || sizes.md
        )}
        aria-hidden="true"
      />

      {label && (
        <span className="text-sm text-dim">
          {label}
        </span>
      )}
    </div>
  );
}

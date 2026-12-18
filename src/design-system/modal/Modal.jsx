
import { FiX } from "react-icons/fi";
import { cn } from "../../lib/cn";

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  className,
  contentClassName,
}) {
  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-voile p-4",
        className
      )}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "w-full rounded-xl border border-ligne bg-panneau p-6 text-txt shadow-xl",
          sizes[size],
          contentClassName
        )}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-txt">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-dim hover:text-txt"
          >
            <FiX size={20} />
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}

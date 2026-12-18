import { forwardRef } from "react";

const Checkbox = forwardRef(
  ({ label, error, className = "", id, ...props }, ref) => {
    return (
      <div className={className}>
        <label
          htmlFor={id}
          className="flex cursor-pointer items-center gap-2"
        >
          <input
            ref={ref}
            id={id}
            type="checkbox"
            className="h-4 w-4 cursor-pointer rounded border-bordure-champ bg-panneau text-p3 accent-p3 focus:ring-2 focus:ring-info"
            {...props}
          />

          {label && (
            <span className="text-sm text-txt">
              {label}
            </span>
          )}
        </label>

        {error && (
          <p className="mt-1 text-sm text-alerte">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
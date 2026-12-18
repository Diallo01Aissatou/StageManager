
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

const Textarea = forwardRef(function Textarea(
  {
    id,
    name,
    value,
    onChange,
    placeholder = "",
    disabled = false,
    required = false,
    label,
    error,
    helperText,
    className = "",
    ...props
  },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-txt"
        >
          {label}
          {required && <span className="text-alerte"> *</span>}
        </label>
      )}

      <textarea
        ref={ref}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        {...props}
        className={cn(
          "w-full min-h-24 rounded-md border px-3 py-2 text-sm outline-none transition-colors resize-y",
          "bg-panneau text-txt placeholder:text-faint",
          error
            ? "border-alerte focus:border-alerte focus:ring-2 focus:ring-alerte-doux"
            : "border-bordure-champ focus:border-info focus:ring-2 focus:ring-info-doux",
          "disabled:cursor-not-allowed disabled:bg-panneau2 disabled:text-dim",
          className
        )}
      />

      {error ? (
        <p className="text-sm text-alerte">{error}</p>
      ) : helperText ? (
        <p className="text-sm text-dim">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

export default Textarea;

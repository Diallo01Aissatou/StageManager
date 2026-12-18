
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

const Select = forwardRef(function Select(
  {
    id,
    name,
    label,
    value,
    onChange,
    options = [],
    placeholder = "Sélectionner une option",
    disabled = false,
    required = false,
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
        <label htmlFor={id} className="text-sm font-medium text-txt">
          {label}
          {required && <span className="text-alerte"> *</span>}
        </label>
      )}

      <select
        ref={ref}
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={cn(
          "w-full h-9 rounded-md border bg-panneau px-3 text-sm text-txt outline-none transition-colors",
          error
            ? "border-alerte focus:border-alerte focus:ring-2 focus:ring-alerte-doux"
            : "border-bordure-champ focus:border-info focus:ring-2 focus:ring-info-doux",
          "disabled:cursor-not-allowed disabled:bg-panneau2 disabled:text-dim",
          className
        )}
        {...props}
      >
        <option value="" disabled>
          {placeholder}
        </option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error ? (
        <p className="text-sm text-alerte">{error}</p>
      ) : helperText ? (
        <p className="text-sm text-dim">{helperText}</p>
      ) : null}
    </div>
  );
});

export default Select;

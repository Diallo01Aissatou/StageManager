import { forwardRef } from "react";
import { cn } from "../../lib/cn";

const Input = forwardRef(function Input(
  {
    type = "text",
    id,
    name,
    label,
    placeholder = "",
    value,
    onChange,
    disabled = false,
    readOnly = false,
    required = false,
    error,
    helperText,
    icon: Icon,
    rightIcon,
    onRightIconClick,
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

      <div className="relative">
        {Icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-faint">
            <Icon size={16} />
          </span>
        )}

        <input
          ref={ref}
          id={id}
          {...props}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          className={cn(
            "w-full h-9 rounded-md border px-3 text-sm outline-none transition-colors",
            "bg-panneau text-txt placeholder:text-faint",
            Icon && "pl-10",
            rightIcon && "pr-10",
            error
              ? "border-alerte focus:border-alerte focus:ring-2 focus:ring-alerte-doux"
              : "border-bordure-champ focus:border-info focus:ring-2 focus:ring-info-doux",
            "disabled:cursor-not-allowed disabled:bg-panneau2 disabled:text-dim",
            className
          )}
        />

        {rightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-faint hover:text-txt"
          >
            {rightIcon}
          </button>
        )}
      </div>

      {error && <p className="text-sm text-alerte">{error}</p>}

      {!error && helperText && (
        <p className="text-sm text-dim">
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;
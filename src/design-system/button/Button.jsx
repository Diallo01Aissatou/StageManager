import { cn } from "../../lib/cn"

export default function Button({
    children,
    onClick,
    variant="primary",
    size="md",
    disabled=false,
    className="",
    type="button",
    isloading=false,
    ...props
}) {
  const variants = {
    primary:
      "bg-p3 text-white hover:bg-phase-preparation",

    secondary:
      "bg-panneau2 text-txt border border-ligne hover:bg-ligne/50",

    danger:
      "border border-alerte/40 bg-panneau text-alerte hover:bg-alerte-doux",

    outline:
      "border border-bordure-champ bg-panneau text-txt hover:bg-panneau2",
  };
    const sizes={
        sm:"px-3 py-1.5 text-sm",
        md:"px-4 py-2 text-sm",
        lg:"px-6 py-2 text-base",
        }
   const baseStyles =
  "inline-flex items-center justify-center cursor-pointer rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info disabled:opacity-50 disabled:cursor-not-allowed";
  return (
    <button
    type={type}
    {...props}
    disabled={disabled || isloading }
    onClick={onClick}
    className={cn(
        baseStyles,
        variants[variant] || variants.primary ,
        sizes[size] || sizes.sm,
        className
    )}

    >
        {isloading ? "Chargement...": children}
    </button>
  )
}

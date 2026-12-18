
import { cn } from "../../lib/cn";

export default function Card({
  children,
  className = "",
  ...props
}) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-xl border border-ligne bg-panneau p-4 text-txt shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

 
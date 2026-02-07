/**
 * Badge component for status indicators.
 */

interface BadgeProps {
  variant?: "success" | "warning" | "error" | "info" | "neutral" | "brand";
  children: React.ReactNode;
  className?: string;
  /** Optional dot indicator */
  dot?: boolean;
}

const variantClasses = {
  success: "badge-success",
  warning: "badge-warning",
  error: "badge-error",
  info: "badge-info",
  neutral: "badge-neutral",
  brand: "badge-brand",
};

export function Badge({
  variant = "neutral",
  children,
  className = "",
  dot = false,
}: BadgeProps) {
  return (
    <span className={`badge ${variantClasses[variant]} ${className}`}>
      {dot && (
        <span
          className={`
            w-1.5 h-1.5 rounded-full mr-1.5
            ${variant === "success" ? "bg-emerald-500" : ""}
            ${variant === "warning" ? "bg-amber-500" : ""}
            ${variant === "error" ? "bg-red-500" : ""}
            ${variant === "info" ? "bg-blue-500" : ""}
            ${variant === "neutral" ? "bg-slate-400" : ""}
            ${variant === "brand" ? "bg-brand-500" : ""}
          `}
        />
      )}
      {children}
    </span>
  );
}

/**
 * SectionCard - Container component for dashboard sections.
 * Clean, minimal design with optional header and actions.
 */

import type { ReactNode } from "react";

export interface SectionCardProps {
  /** Card title */
  title?: string;
  /** Optional subtitle or description */
  subtitle?: string;
  /** Optional badge/tag next to title */
  badge?: ReactNode;
  /** Optional action button on the right of header */
  action?: ReactNode;
  /** Card content */
  children: ReactNode;
  /** Optional className for customization */
  className?: string;
  /** Padding variant */
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function SectionCard({
  title,
  subtitle,
  badge,
  action,
  children,
  className = "",
  padding = "md",
}: SectionCardProps) {
  const hasHeader = title || subtitle || badge || action;

  return (
    <div
      className={`
        bg-white rounded-xl border border-gray-200
        shadow-sm overflow-hidden
        ${className}
      `}
    >
      {hasHeader && (
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              {title && (
                <h3 className="text-base font-semibold text-gray-900">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
              )}
            </div>
            {badge}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={paddingStyles[padding]}>{children}</div>
    </div>
  );
}

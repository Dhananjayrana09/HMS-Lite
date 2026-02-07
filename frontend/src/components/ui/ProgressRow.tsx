/**
 * ProgressRow - Row component with label, counts, and progress bar.
 * Used for department attendance breakdown.
 */

import type { ReactNode } from "react";

export interface ProgressRowProps {
  /** Label/title */
  label: string;
  /** Current value */
  current: number;
  /** Total/max value */
  total: number;
  /** Optional icon */
  icon?: ReactNode;
  /** Progress bar color */
  color?: "blue" | "green" | "amber" | "rose";
}

const colorStyles = {
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
};

export function ProgressRow({
  label,
  current,
  total,
  icon,
  color = "blue",
}: ProgressRowProps) {
  const percentage = total > 0 ? Math.round((current / total) * 100) : 0;

  return (
    <div className="flex items-center gap-4 py-3">
      {/* Icon */}
      {icon && (
        <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0">
          <span className="text-gray-500">{icon}</span>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-sm font-medium text-gray-900 truncate">
            {label}
          </span>
          <span className="text-sm text-gray-500 shrink-0 ml-2">
            {current}/{total}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${colorStyles[color]} rounded-full transition-all duration-500 ease-out`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Percentage */}
      <div className="w-12 text-right shrink-0">
        <span
          className={`
            text-sm font-semibold
            ${percentage >= 80 ? "text-emerald-600" : percentage >= 50 ? "text-amber-600" : "text-gray-600"}
          `}
        >
          {percentage}%
        </span>
      </div>
    </div>
  );
}

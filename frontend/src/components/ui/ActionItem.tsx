/**
 * ActionItem - Quick action button component for dashboard.
 * Professional hover states with icon support.
 */

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export interface ActionItemProps {
  /** Title of the action */
  title: string;
  /** Description/subtitle */
  description?: string;
  /** Icon to display */
  icon: ReactNode;
  /** Click handler */
  onClick: () => void;
  /** Visual variant */
  variant?: "default" | "primary";
}

export function ActionItem({
  title,
  description,
  icon,
  onClick,
  variant = "default",
}: ActionItemProps) {
  const isPrimary = variant === "primary";

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 p-4 rounded-lg
        text-left transition-all duration-200 group
        ${
          isPrimary
            ? "bg-indigo-600 hover:bg-indigo-700 text-white"
            : "bg-gray-50 hover:bg-gray-100 border border-gray-200 hover:border-gray-300"
        }
      `}
    >
      {/* Icon */}
      <div
        className={`
          w-10 h-10 rounded-lg flex items-center justify-center shrink-0
          ${isPrimary ? "bg-indigo-500" : "bg-white border border-gray-200"}
        `}
      >
        <span className={isPrimary ? "text-white" : "text-gray-600"}>
          {icon}
        </span>
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <p
          className={`
            font-medium truncate
            ${isPrimary ? "text-white" : "text-gray-900"}
          `}
        >
          {title}
        </p>
        {description && (
          <p
            className={`
              text-sm truncate mt-0.5
              ${isPrimary ? "text-indigo-200" : "text-gray-500"}
            `}
          >
            {description}
          </p>
        )}
      </div>

      {/* Arrow */}
      <ChevronRight
        className={`
          w-5 h-5 opacity-0 -translate-x-2 
          group-hover:opacity-100 group-hover:translate-x-0
          transition-all duration-200
          ${isPrimary ? "text-indigo-200" : "text-gray-400"}
        `}
      />
    </button>
  );
}

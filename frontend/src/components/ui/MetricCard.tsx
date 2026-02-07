/**
 * MetricCard - Premium KPI card component for dashboard metrics.
 * Inspired by Stripe/Linear dashboard design.
 */

import type { ReactNode } from "react";

export interface MetricCardProps {
  /** Label/title for the metric */
  label: string;
  /** The main value to display */
  value: string | number;
  /** Optional helper text below the value */
  helper?: string;
  /** Optional icon element */
  icon?: ReactNode;
  /** Color accent for the card */
  accent?: "blue" | "green" | "amber" | "rose" | "violet" | "slate";
  /** Optional trend indicator */
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

const accentStyles = {
  blue: {
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    border: "border-l-blue-500",
  },
  green: {
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    border: "border-l-emerald-500",
  },
  amber: {
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    border: "border-l-amber-500",
  },
  rose: {
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    border: "border-l-rose-500",
  },
  violet: {
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    border: "border-l-violet-500",
  },
  slate: {
    iconBg: "bg-slate-100",
    iconColor: "text-slate-600",
    border: "border-l-slate-400",
  },
};

export function MetricCard({
  label,
  value,
  helper,
  icon,
  accent = "blue",
  trend,
}: MetricCardProps) {
  const styles = accentStyles[accent];

  return (
    <div
      className={`
        relative bg-white rounded-xl border border-gray-200 
        border-l-4 ${styles.border}
        p-5 transition-all duration-200
        hover:shadow-md hover:border-gray-300
      `}
    >
      {/* Top row: Icon + Label */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-500 uppercase tracking-wide">
          {label}
        </span>
        {icon && (
          <div
            className={`
              w-10 h-10 rounded-lg ${styles.iconBg} ${styles.iconColor}
              flex items-center justify-center
            `}
          >
            {icon}
          </div>
        )}
      </div>

      {/* Main value */}
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900 tracking-tight">
          {value}
        </span>
        {trend && (
          <span
            className={`
              text-sm font-medium
              ${trend.isPositive ? "text-emerald-600" : "text-rose-600"}
            `}
          >
            {trend.isPositive ? "↑" : "↓"} {Math.abs(trend.value)}%
          </span>
        )}
      </div>

      {/* Helper text */}
      {helper && <p className="mt-1 text-sm text-gray-400">{helper}</p>}
    </div>
  );
}

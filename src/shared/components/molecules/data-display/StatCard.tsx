import React from "react";

export interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  hint?: React.ReactNode;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
  className?: string;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  icon,
  hint,
  trend,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-[var(--ui-radius-lg)] bg-[var(--ui-bg-surface)] ui-border transition-all duration-200 flex flex-col justify-between gap-3 ${
        onClick ? "cursor-pointer hover:shadow-md hover:border-[var(--ui-primary)]" : ""
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--ui-text-secondary)] uppercase tracking-wider truncate">
          {label}
        </span>
        {icon && (
          <div className="w-8 h-8 rounded-[var(--ui-radius-md)] bg-[var(--ui-primary-soft)] text-[var(--ui-primary)] flex items-center justify-center shrink-0">
            {icon}
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="text-2xl font-bold tracking-tight text-[var(--ui-text-primary)]">
          {value}
        </span>
        {trend && (
          <span
            className={`text-xs font-semibold ${
              trend.isPositive ? "text-[var(--ui-success)]" : "text-[var(--ui-danger)]"
            }`}
          >
            {trend.value}
          </span>
        )}
      </div>

      {hint && (
        <div className="text-xs text-[var(--ui-text-tertiary)] truncate">
          {hint}
        </div>
      )}
    </div>
  );
};


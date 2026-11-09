import React from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/shared/components/atoms/Button";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

export interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  onBack?: () => void;
  backTooltip?: string;
  actions?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumbs,
  onBack,
  backTooltip = "Volver",
  actions,
  extra,
  className = "",
}) => {
  return (
    <div className={`space-y-3 pb-2 w-full ${className}`}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs items={breadcrumbs} />
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {onBack && (
            <Button
              icon={<ArrowLeft size={16} />}
              onClick={onBack}
              tooltip={backTooltip}
              className="shrink-0"
            />
          )}

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--ui-text-primary)] m-0 truncate">
                {title}
              </h1>
              {extra}
            </div>

            {subtitle && (
              <p className="text-xs md:text-sm text-[var(--ui-text-secondary)] m-0 mt-0.5 truncate max-w-2xl">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};


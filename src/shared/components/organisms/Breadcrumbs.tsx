import React from "react";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  showHome?: boolean;
  onHomeClick?: () => void;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  showHome = true,
  onHomeClick,
  className = "",
}) => {
  return (
    <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs text-[var(--ui-text-secondary)] ${className}`}>
      {showHome && (
        <>
          <button
            type="button"
            onClick={onHomeClick}
            className="hover:text-[var(--ui-primary)] transition-colors cursor-pointer flex items-center"
            title="Inicio"
          >
            <Home size={14} />
          </button>
          {items.length > 0 && <ChevronRight size={12} className="text-[var(--ui-text-tertiary)] shrink-0" />}
        </>
      )}

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            {isLast ? (
              <span className="font-semibold text-[var(--ui-text-primary)] truncate max-w-[200px] sm:max-w-xs">
                {item.label}
              </span>
            ) : item.onClick || item.href ? (
              <button
                type="button"
                onClick={item.onClick}
                className="hover:text-[var(--ui-primary)] transition-colors truncate max-w-[150px] cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className="truncate max-w-[150px]">{item.label}</span>
            )}

            {!isLast && <ChevronRight size={12} className="text-[var(--ui-text-tertiary)] shrink-0" />}
          </React.Fragment>
        );
      })}
    </nav>
  );
};


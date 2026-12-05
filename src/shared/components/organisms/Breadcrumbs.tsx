import React from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import { ROUTES } from "@/shared/config/routes.constants";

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
  const navigate = useNavigate();

  const handleHomeClick = () => {
    if (onHomeClick) {
      onHomeClick();
    } else {
      navigate(ROUTES.root);
    }
  };

  // Filtrar automáticamente "Dashboard" o "Inicio" de la lista de migas
  // ya que el icono Home representa la raíz/dashboard del sistema.
  const displayItems = items.filter((item) => {
    if (typeof item.label === "string") {
      const lower = item.label.toLowerCase().trim();
      return lower !== "dashboard" && lower !== "inicio";
    }
    return true;
  });

  return (
    <nav
      aria-label="Ruta de navegación"
      className={`flex items-center gap-1.5 text-xs text-[var(--ui-text-secondary)] select-none ${className}`}
    >
      {showHome && (
        <>
          <button
            type="button"
            onClick={handleHomeClick}
            className="inline-flex items-center justify-center p-1 rounded hover:text-[var(--ui-primary)] hover:bg-[var(--ui-bg-muted)] transition-colors cursor-pointer text-[var(--ui-text-tertiary)]"
            title="Ir a inicio"
            aria-label="Ir a inicio"
          >
            <Home size={14} />
          </button>
          {displayItems.length > 0 && (
            <ChevronRight size={12} className="text-[var(--ui-text-quaternary)] shrink-0" />
          )}
        </>
      )}

      {displayItems.map((item, index) => {
        const isLast = index === displayItems.length - 1;

        return (
          <React.Fragment key={index}>
            <div className="flex items-center gap-1 min-w-0">
              {item.icon && <span className="shrink-0">{item.icon}</span>}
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
            </div>

            {!isLast && (
              <ChevronRight size={12} className="text-[var(--ui-text-quaternary)] shrink-0" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

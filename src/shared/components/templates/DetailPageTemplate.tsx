import React from "react";
import { PageHeader, type PageHeaderProps } from "@/shared/components/organisms/PageHeader";
import { StatCardGrid, type StatCardGridProps } from "@/shared/components/organisms/StatCardGrid";
import { ErrorState, type ErrorStateProps } from "@/shared/components/molecules/feedback/ErrorState";
import { CardSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface DetailPageTemplateProps {
  /** Configuración de la cabecera del detalle */
  header: PageHeaderProps;

  /** Estadísticas o métricas de la entidad */
  stats?: StatCardGridProps;

  /** Contenido principal del detalle */
  children: React.ReactNode;

  /** Barra lateral de información secundaria opcional */
  sidebar?: React.ReactNode;

  /** Estado de error */
  error?: ErrorStateProps | null;

  /** Estado de carga */
  loading?: boolean;

  className?: string;
}

export const DetailPageTemplate: React.FC<DetailPageTemplateProps> = ({
  header,
  stats,
  children,
  sidebar,
  error,
  loading = false,
  className = "",
}) => {
  return (
    <div className={`space-y-6 w-full ${className}`}>
      {/* Cabecera */}
      <PageHeader {...header} />

      {/* Error */}
      {error ? (
        <div className="p-8 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border">
          <ErrorState {...error} />
        </div>
      ) : loading ? (
        <div className="space-y-6">
          <CardSkeleton count={3} />
          <div className="p-8 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border animate-pulse h-64" />
        </div>
      ) : (
        <>
          {/* Métricas */}
          {stats && <StatCardGrid {...stats} />}

          {/* Layout Principal: Contenido + Sidebar opcional */}
          {sidebar ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">{children}</div>
              <div className="space-y-6">{sidebar}</div>
            </div>
          ) : (
            <div className="w-full">{children}</div>
          )}
        </>
      )}
    </div>
  );
};


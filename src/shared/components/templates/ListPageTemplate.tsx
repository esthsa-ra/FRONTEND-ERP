import React from "react";
import { PageHeader, type PageHeaderProps } from "@/shared/components/organisms/PageHeader";
import { StatCardGrid, type StatCardGridProps } from "@/shared/components/organisms/StatCardGrid";
import { FilterPanel, type FilterPanelProps } from "@/shared/components/organisms/FilterPanel";
import { Toolbar, type ToolbarProps } from "@/shared/components/organisms/Toolbar";
import {
  DataTable,
  type DataTablePaginationProps,
  type DataTableProps,
} from "@/shared/components/organisms/DataTable";
import { ErrorState, type ErrorStateProps } from "@/shared/components/molecules/feedback/ErrorState";
import { TableSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface ListPageTemplateProps<T extends object> {
  /** Configuración del encabezado de página */
  header: PageHeaderProps;

  /** Métricas / KPIs superiores opcionales */
  stats?: StatCardGridProps;

  /** Barra / Panel de filtros desplegable */
  filters?: FilterPanelProps;

  /** Barra de herramientas de la tabla (búsqueda, refresh, contador) */
  toolbar?: ToolbarProps;

  /** Configuración de la tabla de datos */
  table: Omit<DataTableProps<T>, "pagination">;

  /** Controles de paginación; la página define resetKey según sus propios criterios. */
  pagination?: DataTablePaginationProps;

  /** Estado de error de la página */
  error?: ErrorStateProps | null;

  /** Estado de carga global */
  loading?: boolean;

  /** Modales, cajones u otros elementos complementarios */
  children?: React.ReactNode;

  className?: string;
}

export function ListPageTemplate<T extends object>({
  header,
  stats,
  filters,
  toolbar,
  table,
  pagination,
  error,
  loading = false,
  children,
  className = "",
}: ListPageTemplateProps<T>) {
  const paginationConfig: DataTablePaginationProps | undefined = pagination
    ? {
        ...pagination,
        mode: pagination.mode ?? "server",
      }
    : undefined;

  return (
    <div className={`space-y-4 md:space-y-5 w-full ${className}`}>
      {/* 1. Encabezado de dos zonas (Título/Breadcrumbs y Acciones principales) */}
      <PageHeader {...header} />

      {/* 2. Tarjetas de métricas / KPI opcionales */}
      {stats && (
        <StatCardGrid {...stats} loading={loading && stats.loading !== false} />
      )}

      {/* 3. Búsqueda, filtros activos y controles desplegables antes de la tabla */}
      {filters ? (
        <FilterPanel {...filters} toolbar={toolbar} />
      ) : (
        toolbar && <Toolbar {...toolbar} />
      )}

      {/* 4. Contenido Principal: Error, Loading o Tabla de Datos */}
      {error ? (
        <div className="p-8 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border shadow-xs">
          <ErrorState {...error} />
        </div>
      ) : loading && (!table.data || table.data.length === 0) ? (
        <TableSkeleton rows={5} />
      ) : (
        <DataTable<T>
          {...table}
          pagination={paginationConfig}
          loading={loading || table.loading}
        />
      )}

      {/* 5. Modales o elementos hijos */}
      {children}
    </div>
  );
}

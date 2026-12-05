import React from "react";
import { PageHeader, type PageHeaderProps } from "@/shared/components/organisms/PageHeader";
import { StatCardGrid, type StatCardGridProps } from "@/shared/components/organisms/StatCardGrid";
import { FilterPanel, type FilterPanelProps } from "@/shared/components/organisms/filtering/FilterPanel";
import { Toolbar, type ToolbarProps } from "@/shared/components/organisms/Toolbar";
import { DataTable, type DataTableProps } from "@/shared/components/organisms/DataTable";
import { Pagination, type PaginationProps } from "@/shared/components/molecules/data-display/Pagination";
import { ErrorState, type ErrorStateProps } from "@/shared/components/molecules/feedback/ErrorState";
import { TableSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface ListPageTemplateProps<T extends Record<string, unknown>> {
  /** Configuración del encabezado de página */
  header: PageHeaderProps;

  /** Métricas / KPIs superiores opcionales */
  stats?: StatCardGridProps;

  /** Barra / Panel de filtros desplegable */
  filters?: FilterPanelProps;

  /** Barra de herramientas de la tabla (búsqueda, refresh, contador) */
  toolbar?: ToolbarProps;

  /** Configuración de la tabla de datos */
  table: DataTableProps<T>;

  /** Controles de paginación de la tabla */
  pagination?: PaginationProps;

  /** Estado de error de la página */
  error?: ErrorStateProps | null;

  /** Estado de carga global */
  loading?: boolean;

  /** Modales, cajones u otros elementos complementarios */
  children?: React.ReactNode;

  className?: string;
}

export function ListPageTemplate<T extends Record<string, unknown>>({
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
        <div className="space-y-1">
          <DataTable<T> {...table} loading={loading || table.loading} />

          {/* 5. Pie de Tabla: Selector de Filas y Paginación Equilibrada */}
          {pagination && <Pagination {...pagination} />}
        </div>
      )}

      {/* 6. Modales o elementos hijos */}
      {children}
    </div>
  );
}

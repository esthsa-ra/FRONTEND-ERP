import React from "react";
import { PageHeader, type PageHeaderProps } from "@/shared/components/organisms/PageHeader";
import { StatCardGrid, type StatCardGridProps } from "@/shared/components/organisms/StatCardGrid";
import { FilterPanel, type FilterPanelProps } from "@/shared/components/organisms/FilterPanel";
import { Toolbar, type ToolbarProps } from "@/shared/components/organisms/Toolbar";
import { DataTable, type DataTableProps } from "@/shared/components/organisms/DataTable";
import { Pagination, type PaginationProps } from "@/shared/components/molecules/data-display/Pagination";
import { ErrorState, type ErrorStateProps } from "@/shared/components/molecules/feedback/ErrorState";
import { TableSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface ListPageTemplateProps<T extends Record<string, unknown>> {
  /** Configuración de la cabecera */
  header: PageHeaderProps;

  /** Métricas / KPIs superiores opcionales */
  stats?: StatCardGridProps;

  /** Panel de filtros opcional */
  filters?: FilterPanelProps;

  /** Barra de herramientas (búsqueda, refresh, acciones) */
  toolbar?: ToolbarProps;

  /** Configuración de la tabla */
  table: DataTableProps<T>;

  /** Paginación opcional */
  pagination?: PaginationProps;

  /** Estado de error de la página */
  error?: ErrorStateProps | null;

  /** Estado de carga global */
  loading?: boolean;

  /** Contenido adicional o modales superpuestos */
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
    <div className={`space-y-6 w-full ${className}`}>
      {/* 1. Cabecera */}
      <PageHeader {...header} />

      {/* 2. Tarjetas de métricas / KPI */}
      {stats && (
        <StatCardGrid {...stats} loading={loading && stats.loading !== false} />
      )}

      {/* 3. Panel de Filtros */}
      {filters && <FilterPanel {...filters} />}

      {/* 4. Toolbar */}
      {toolbar && <Toolbar {...toolbar} />}

      {/* 5. Contenido principal: Error, Loading o Tabla */}
      {error ? (
        <div className="p-8 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border">
          <ErrorState {...error} />
        </div>
      ) : loading && (!table.data || table.data.length === 0) ? (
        <TableSkeleton rows={5} />
      ) : (
        <div className="space-y-3">
          <DataTable<T> {...table} loading={loading || table.loading} />

          {/* 6. Paginación */}
          {pagination && <Pagination {...pagination} />}
        </div>
      )}

      {/* 7. Modales u otros elementos complementarios */}
      {children}
    </div>
  );
}


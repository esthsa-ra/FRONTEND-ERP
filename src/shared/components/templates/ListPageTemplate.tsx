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
import { AppSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";
import {
  DEFAULT_LOADING_DELAY_MS,
  DelayedFallback,
} from "@/shared/components/molecules/feedback/DelayedFallback";
import { ErrorState, type ErrorStateProps } from "@/shared/components/molecules/feedback/ErrorState";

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

  /** Tiempo de espera antes de mostrar el skeleton de carga inicial o de tabla. */
  loadingDelay?: number;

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
  loadingDelay = DEFAULT_LOADING_DELAY_MS,
  children,
  className = "",
}: ListPageTemplateProps<T>) {
  const paginationConfig: DataTablePaginationProps | undefined = pagination
    ? {
        ...pagination,
        mode: pagination.mode ?? "server",
      }
    : undefined;
  const isInitialLoading = Boolean(
    !error && (loading || table.loading) && table.data.length === 0,
  );
  const toolbarTotalCount = pagination
    ? pagination.mode === "client"
      ? table.data.length
      : pagination.total ?? table.data.length
    : toolbar?.totalCount;
  const toolbarWithPagination = toolbar
    ? {
        ...toolbar,
        totalCount: toolbarTotalCount,
        currentPage: pagination?.current,
        pageSize:
          pagination?.pageSize ?? pagination?.initialPageSize,
      }
    : undefined;

  return (
    <div className={`space-y-4 md:space-y-5 w-full ${className}`}>
      <DelayedFallback
        active={isInitialLoading}
        delay={loadingDelay}
        contentClassName="space-y-4 md:space-y-5"
        fallback={
          <AppSkeleton.ListPage
            showStats={Boolean(stats?.cards.length)}
            statCount={stats?.cards.length}
            showToolbar={Boolean(toolbar || filters)}
            showSearch={Boolean(toolbar?.onSearchChange)}
            showFilters={Boolean(filters)}
            showBreadcrumbs={Boolean(header.breadcrumbs?.length)}
            showHeaderActions={Boolean(
              header.actions || header.actionsList?.length,
            )}
            showPagination={Boolean(pagination)}
            showRefresh={Boolean(toolbar?.onRefresh)}
            tableColumns={table.columns.length}
            tableColumnKeys={table.columns.map((column) => column.key)}
            tableColumnWidths={table.columns.map((column) => column.width)}
            tableColumnTitles={table.columns.map((column) => column.title)}
            tableRows={Math.min(pagination?.pageSize ?? 5, 6)}
            tableSelectable={table.selectable}
          />
        }
      >
        {/* El contenido real permanece montado y visible durante el retraso. */}
        <PageHeader {...header} />
        <div
          aria-hidden="true"
          className="h-1 w-16 rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--ui-primary), var(--ui-secondary))",
          }}
        />

        {stats && <StatCardGrid {...stats} />}

        {filters ? (
          <FilterPanel {...filters} toolbar={toolbarWithPagination} />
        ) : (
          toolbarWithPagination && <Toolbar {...toolbarWithPagination} />
        )}

        {error ? (
          <div className="p-8 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border shadow-xs">
            <ErrorState {...error} />
          </div>
        ) : (
          <DataTable<T>
            {...table}
            pagination={paginationConfig}
            loading={loading || table.loading}
            loadingDelay={loadingDelay}
          />
        )}
      </DelayedFallback>

      {children}
    </div>
  );
}

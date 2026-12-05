import React from "react";
import { Skeleton } from "@/shared/components/atoms/Skeleton";
import { DataTableSkeleton } from "./DataTableSkeleton";

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="w-full space-y-3 p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border">
      <div className="flex justify-between items-center pb-2 border-b border-[var(--ui-border-soft)]">
        <Skeleton.Input active size="small" style={{ width: 140 }} />
        <Skeleton.Input active size="small" style={{ width: 220 }} />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex gap-4 items-center py-2 border-b border-[var(--ui-border-soft)] last:border-none">
          <Skeleton.Avatar active size="small" shape="square" />
          <Skeleton.Input active size="small" style={{ width: "25%" }} />
          <Skeleton.Input active size="small" style={{ width: "35%" }} />
          <Skeleton.Input active size="small" style={{ width: "15%" }} />
          <Skeleton.Button active size="small" style={{ width: 60 }} />
        </div>
      ))}
    </div>
  );
};

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="p-4 bg-[var(--ui-bg-surface)] rounded-[var(--ui-radius-lg)] ui-border space-y-3">
          <div className="flex justify-between items-center">
            <Skeleton.Input active size="small" style={{ width: 80 }} />
            <Skeleton.Avatar active size="small" />
          </div>
          <Skeleton.Input active size="large" style={{ width: 110 }} />
          <Skeleton.Input active size="small" style={{ width: 140 }} />
        </div>
      ))}
    </div>
  );
};

export interface ListPageSkeletonProps {
  showStats?: boolean;
  showToolbar?: boolean;
  showSearch?: boolean;
  showFilters?: boolean;
  showBreadcrumbs?: boolean;
  showHeaderActions?: boolean;
  showPagination?: boolean;
  showRefresh?: boolean;
  statCount?: number;
  tableColumns?: number;
  tableColumnKeys?: readonly string[];
  tableColumnWidths?: readonly (number | string | undefined)[];
  tableColumnTitles?: readonly React.ReactNode[];
  tableRows?: number;
  tableSelectable?: boolean;
}

/** Estructura de carga inicial de una página de listado. */
export const ListPageSkeleton: React.FC<ListPageSkeletonProps> = ({
  showStats = false,
  showToolbar = true,
  showSearch = true,
  showFilters = false,
  showBreadcrumbs = true,
  showHeaderActions = true,
  showPagination = true,
  showRefresh = true,
  statCount = 4,
  tableColumns = 5,
  tableColumnKeys,
  tableColumnWidths,
  tableColumnTitles,
  tableRows = 5,
  tableSelectable = false,
}) => (
  <div className="w-full space-y-4 md:space-y-5" aria-busy="true">
    {showBreadcrumbs && (
      <div className="flex items-center gap-2">
        <Skeleton.Input active size="small" style={{ width: 72 }} />
        <Skeleton.Input active size="small" style={{ width: 88 }} />
        <Skeleton.Input active size="small" style={{ width: 64 }} />
      </div>
    )}

    <header className="flex flex-col gap-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 space-y-2">
        <Skeleton.Input active size="large" style={{ width: "min(360px, 70vw)" }} />
        <Skeleton.Input active style={{ width: "min(480px, 80vw)" }} />
      </div>
      {showHeaderActions && (
        <div className="flex shrink-0 items-center gap-2">
          <Skeleton.Button active />
          <Skeleton.Button active />
        </div>
      )}
    </header>

    {showStats && <CardSkeleton count={statCount} />}

    {showToolbar && (
      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {showSearch && (
            <Skeleton.Input
              active
              size="large"
              style={{ width: "min(288px, 100%)" }}
            />
          )}
          <Skeleton.Input active size="small" style={{ width: 164 }} />
        </div>
        <div className="flex shrink-0 items-center justify-end gap-2">
          {showFilters && <Skeleton.Button active size="small" />}
          {showRefresh && <Skeleton.Button active size="small" />}
        </div>
      </div>
    )}

    {showFilters && (
      <div className="flex flex-wrap gap-2">
        <Skeleton.Input active size="small" style={{ width: 104 }} />
        <Skeleton.Input active size="small" style={{ width: 128 }} />
      </div>
    )}

    <DataTableSkeleton
      columns={tableColumns}
      columnKeys={tableColumnKeys}
      columnWidths={tableColumnWidths}
      columnTitles={tableColumnTitles}
      rows={tableRows}
      selectable={tableSelectable}
    />

    {showPagination && (
      <div className="flex flex-col items-center justify-between gap-3 pt-2 sm:flex-row">
        <div className="flex items-center gap-3">
          <Skeleton.Input active size="small" style={{ width: 80 }} />
          <Skeleton.Input active size="small" style={{ width: 112 }} />
        </div>
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton.Button key={index} active size="small" />
          ))}
        </div>
      </div>
    )}
  </div>
);

export const FormSkeleton: React.FC<{ fields?: number }> = ({ fields = 4 }) => {
  return (
    <div className="space-y-4 w-full">
      {Array.from({ length: fields }).map((_, i) => (
        <div key={i} className="space-y-1.5">
          <Skeleton.Input active size="small" style={{ width: 100 }} />
          <Skeleton.Input active block style={{ width: "100%" }} />
        </div>
      ))}
      <div className="flex justify-end gap-2 pt-4">
        <Skeleton.Button active style={{ width: 80 }} />
        <Skeleton.Button active style={{ width: 100 }} />
      </div>
    </div>
  );
};

export const AppSkeleton = {
  Table: TableSkeleton,
  Card: CardSkeleton,
  Form: FormSkeleton,
  ListPage: ListPageSkeleton,
};


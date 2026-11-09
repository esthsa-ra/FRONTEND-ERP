// src/shared/components/feedback/DataTable.tsx
//
// Reusable data table built on Ant Design's Table component.
// Features:
//   · Sortable column headers (asc/desc toggles)
//   · Row checkbox selection (multi-select)
//   · Header background --color-bg-main-1
//   · Zero hardcoded data — everything via props
//   · Generic <T> for full type safety
//
// Used across all feature modules (Users, Roles, Permissions, Branches, etc.)

import { memo, useMemo } from "react";
import { Table } from "antd";
import type { TableProps } from "antd";
import type { ColumnType, SorterResult } from "antd/es/table/interface";
import type { Key } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface DataTableColumn<T> {
  /** Unique key for the column */
  key: string;

  /** Column header title */
  title: string;

  /** Data field key */
  dataIndex: string;

  /** If true, column is sortable */
  sortable?: boolean;

  /** Optional render function for custom cell content */
  render?: (value: unknown, record: T, index: number) => React.ReactNode;

  /** Fixed width */
  width?: number | string;

  /** Alignment */
  align?: "left" | "center" | "right";

  /** Whether the column is fixed left/right */
  fixed?: "left" | "right";

  /** Ellipsis overflow */
  ellipsis?: boolean;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  /** Table columns configuration */
  columns: DataTableColumn<T>[];

  /** Data source */
  data: T[];

  /** Unique key field for each row. Defaults to "id" */
  rowKey?: string;

  /** Loading state */
  loading?: boolean;

  /** Enable row selection checkboxes */
  selectable?: boolean;

  /** Currently selected row keys (controlled) */
  selectedRowKeys?: Key[];

  /** Fires when selection changes */
  onSelectionChange?: (keys: Key[], rows: T[]) => void;

  /** Current sort field */
  sortField?: string;

  /** Current sort order */
  sortOrder?: "ascend" | "descend" | null;

  /** Fires when sort changes */
  onSortChange?: (field: string, order: "ascend" | "descend" | null) => void;

  /** Table scroll config */
  scroll?: { x?: number | string; y?: number | string };

  /** Empty state text */
  emptyText?: string;

  /** Custom class name for rows */
  rowClassName?: (record: T, index: number) => string;

  /** Expandable row configuration */
  expandable?: {
    expandedRowRender: (record: T) => React.ReactNode;
    expandedRowKeys?: Key[];
    onExpand?: (expanded: boolean, record: T) => void;
    rowExpandable?: (record: T) => boolean;
  };
}

// ─── CSS for header override ───────────────────────────────────────────────
// Injected once to style the Ant Design Table header cells
const TABLE_STYLES = `
  .app-data-table {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  .app-data-table .ant-table-thead > tr > th,
  .app-data-table .ant-table-thead > tr > td {
    background: var(--color-bg-main-1) !important;
    color: var(--color-text-primary) !important;
    font-weight: 600 !important;
    font-size: var(--text-sm) !important;
    border-bottom: 1px solid var(--color-border-light) !important;
    padding: var(--space-2) var(--space-3) !important;
  }
  .app-data-table .ant-table-thead > tr > th::before {
    display: none !important;
  }
  .app-data-table .ant-table-tbody > tr > td {
    border-bottom: 1px solid var(--color-border-light) !important;
    padding: var(--space-2) var(--space-3) !important;
    color: var(--color-text-secondary) !important;
    font-size: var(--text-sm) !important;
  }
  .app-data-table .ant-table-tbody > tr:hover > td {
    background: var(--color-text-quaternary) !important;
  }
  .app-data-table .ant-table-tbody > tr.ant-table-row-selected > td {
    background: var(--color-blue-20) !important;
  }
  .app-data-table .ant-table {
    background: transparent !important;
  }
  .app-data-table .ant-table-container {
    border-radius: var(--radius-lg) !important;
    border: 1px solid var(--color-border-light) !important;
    overflow: hidden;
  }
  .app-data-table .ant-checkbox-inner {
    background: transparent !important;
    border-color: var(--color-border-light) !important;
  }
  .app-data-table .ant-checkbox-checked .ant-checkbox-inner {
    background: var(--color-blue-500) !important;
    border-color: var(--color-blue-500) !important;
  }
  .app-data-table .ant-table-column-sorter {
    color: var(--color-text-tertiary) !important;
  }
  .app-data-table .ant-table-column-sorter-up.active,
  .app-data-table .ant-table-column-sorter-down.active {
    color: var(--color-blue-500) !important;
  }
  .app-data-table .ant-empty-description {
    color: var(--color-text-tertiary) !important;
  }
  .app-data-table .ant-table-cell-fix-right,
  .app-data-table .ant-table-cell-fix-left {
    background: var(--color-bg-main-2) !important;
  }
  .app-data-table .ant-table-thead > tr > th.ant-table-cell-fix-right,
  .app-data-table .ant-table-thead > tr > th.ant-table-cell-fix-left {
    background: var(--color-bg-main-1) !important;
    z-index: 3 !important;
  }
  .app-data-table .ant-table-tbody > tr:hover > td.ant-table-cell-fix-right,
  .app-data-table .ant-table-tbody > tr:hover > td.ant-table-cell-fix-left {
    background: var(--color-text-quaternary) !important;
  }
  .app-data-table .ant-table-tbody > tr.ant-table-row-selected > td.ant-table-cell-fix-right,
  .app-data-table .ant-table-tbody > tr.ant-table-row-selected > td.ant-table-cell-fix-left {
    background: var(--color-blue-20) !important;
  }
  .app-data-table .ant-table-expanded-row > td {
    background: var(--color-bg-main-1) !important;
    padding: 0 !important;
  }
  .app-data-table .ant-table-row-expand-icon {
    color: var(--color-text-tertiary) !important;
    border-color: var(--color-border-light) !important;
    background: transparent !important;
  }
  @media (max-width: 767px) {
    .app-data-table .ant-table-thead > tr > th,
    .app-data-table .ant-table-thead > tr > td {
      padding: var(--space-1-5) var(--space-2) !important;
      font-size: var(--text-xs) !important;
    }
    .app-data-table .ant-table-tbody > tr > td {
      padding: var(--space-1-5) var(--space-2) !important;
      font-size: var(--text-xs) !important;
    }
  }
`;

let stylesInjected = false;
function injectTableStyles() {
  if (stylesInjected) return;
  const style = document.createElement("style");
  style.textContent = TABLE_STYLES;
  document.head.appendChild(style);
  stylesInjected = true;
}

// ─── Component ─────────────────────────────────────────────────────────────

function DataTableInner<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey = "id",
  loading = false,
  selectable = false,
  selectedRowKeys = [],
  onSelectionChange,
  sortField,
  sortOrder,
  onSortChange,
  scroll,
  emptyText = "No hay datos disponibles",
  rowClassName,
  expandable,
}: DataTableProps<T>) {
  // Inject custom styles once
  if (typeof document !== "undefined") injectTableStyles();

  // Map columns to Ant Design format
  const antColumns: ColumnType<T>[] = useMemo(
    () =>
      columns.map((col) => ({
        key: col.key,
        title: col.title,
        dataIndex: col.dataIndex,
        render: col.render as ColumnType<T>["render"],
        width: col.width,
        align: col.align,
        fixed: col.fixed,
        ellipsis: col.ellipsis,
        sorter: col.sortable ? true : undefined,
        sortOrder:
          col.sortable && sortField === col.dataIndex ? sortOrder : undefined,
      })),
    [columns, sortField, sortOrder]
  );

  // Row selection config
  const rowSelection: TableProps<T>["rowSelection"] = selectable
    ? {
        selectedRowKeys,
        onChange: (keys: Key[], rows: T[]) => {
          onSelectionChange?.(keys, rows);
        },
        columnWidth: 48,
      }
    : undefined;

  // Handle sort change
  const handleTableChange: TableProps<T>["onChange"] = (_pagination, _filters, sorter) => {
    if (onSortChange) {
      const s = sorter as SorterResult<T>;
      onSortChange(
        s.field as string,
        s.order ?? null
      );
    }
  };

  return (
    <div className="app-data-table">
      <Table<T>
        columns={antColumns}
        dataSource={data}
        rowKey={rowKey}
        loading={loading}
        pagination={false}
        rowSelection={rowSelection}
        onChange={handleTableChange}
        scroll={scroll ?? { x: "max-content" }}
        locale={{ emptyText }}
        size="small"
        rowClassName={rowClassName}
        expandable={expandable ? {
          expandedRowRender: expandable.expandedRowRender,
          expandedRowKeys: expandable.expandedRowKeys,
          onExpand: expandable.onExpand,
          rowExpandable: expandable.rowExpandable,
        } : undefined}
      />
    </div>
  );
}

export const DataTable = memo(DataTableInner) as typeof DataTableInner;

import React, { useMemo } from "react";
import { Table } from "antd";
import type { TableProps } from "antd";
import type { ColumnType, SorterResult } from "antd/es/table/interface";
import type { Key } from "react";
import { EmptyState } from "@/shared/components/molecules/feedback/EmptyState";
import { TableSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface DataTableColumn<T> {
  key: string;
  title: React.ReactNode;
  dataIndex: string;
  sortable?: boolean;
  render?: (value: unknown, record: T, index: number) => React.ReactNode;
  width?: number | string;
  align?: "left" | "center" | "right";
  fixed?: "left" | "right";
  ellipsis?: boolean;
}

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey?: string | ((record: T) => string);
  loading?: boolean;
  selectable?: boolean;
  selectedRowKeys?: Key[];
  onSelectionChange?: (keys: Key[], rows: T[]) => void;
  sortField?: string;
  sortOrder?: "ascend" | "descend" | null;
  onSortChange?: (field: string, order: "ascend" | "descend" | null) => void;
  scroll?: { x?: number | string; y?: number | string };
  emptyText?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  rowClassName?: (record: T, index: number) => string;
  className?: string;
  size?: "small" | "middle" | "large";
}

export function DataTable<T extends Record<string, unknown>>({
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
  emptyText,
  emptyActionLabel,
  onEmptyAction,
  rowClassName,
  className = "",
  size = "middle",
}: DataTableProps<T>) {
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

  const rowSelection: TableProps<T>["rowSelection"] = selectable
    ? {
        selectedRowKeys,
        onChange: (keys: Key[], rows: T[]) => {
          onSelectionChange?.(keys, rows);
        },
        columnWidth: 44,
      }
    : undefined;

  const handleTableChange: TableProps<T>["onChange"] = (_pagination, _filters, sorter) => {
    if (onSortChange) {
      const s = sorter as SorterResult<T>;
      onSortChange(s.field as string, s.order ?? null);
    }
  };

  if (loading && (!data || data.length === 0)) {
    return <TableSkeleton rows={5} />;
  }

  return (
    <div className={`w-full overflow-hidden rounded-[var(--ui-radius-lg)] bg-[var(--ui-bg-surface)] ui-border ${className}`}>
      <Table<T>
        columns={antColumns}
        dataSource={data}
        rowKey={rowKey}
        loading={loading}
        pagination={false}
        rowSelection={rowSelection}
        onChange={handleTableChange}
        scroll={scroll ?? { x: "max-content" }}
        size={size}
        rowClassName={rowClassName}
        locale={{
          emptyText: (
            <EmptyState
              title={emptyText}
              actionLabel={emptyActionLabel}
              onAction={onEmptyAction}
            />
          ),
        }}
      />
    </div>
  );
}


import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Table } from "antd";
import type { TableProps } from "antd";
import type { ColumnType, SorterResult } from "antd/es/table/interface";
import type { Key } from "react";

import "./DataTable.css";
import {
  DEFAULT_LOADING_DELAY_MS,
  DelayedFallback,
} from "@/shared/components/molecules/feedback/DelayedFallback";
import { DataTableSkeleton } from "@/shared/components/molecules/feedback/DataTableSkeleton";
import { EmptyState } from "@/shared/components/molecules/feedback/EmptyState";
import {
  Pagination,
  type PaginationProps,
} from "@/shared/components/molecules/data-display/Pagination";

export type DataTableSortOrder = "ascend" | "descend" | null;
export type DataTablePaginationMode = "client" | "server";

/** Configuración de paginación coordinada por la tabla. */
export interface DataTablePaginationProps extends PaginationProps {
  /** En cliente se filtran/ordenan/paginan los datos recibidos; en servidor se delega al consumidor. */
  mode?: DataTablePaginationMode;
  /** Clave definida por el consumidor; al cambiar, reinicia la página. */
  resetKey?: unknown;
}

/** Configuración visual y de ordenamiento de una columna genérica. */
export interface DataTableColumn<T> {
  /** Identificador estable de la columna. */
  key: string;
  /** Título del encabezado. */
  title: ReactNode;
  /** Propiedad del registro usada como valor de la celda. Admite rutas como "profile.name". */
  dataIndex: string;
  /** Habilita el ordenamiento de esta columna. */
  sortable?: boolean;
  /** Renderizado opcional de la celda, sin acoplarse al dominio. */
  render?: (value: unknown, record: T, index: number) => ReactNode;
  /** Ancho de la columna. */
  width?: number | string;
  /** Alineación del contenido. */
  align?: "left" | "center" | "right";
  /** Fija la columna al desplazarse horizontalmente. */
  fixed?: "left" | "right";
  /** Trunca el contenido cuando no cabe. */
  ellipsis?: boolean;
}

/** Propiedades del componente genérico de tabla. */
export interface DataTableProps<T extends object> {
  /** Definición de las columnas. */
  columns: DataTableColumn<T>[];
  /** Datos completos en modo cliente o registros de la página actual en modo servidor. */
  data: T[];
  /** Campo o selector estable de la fila. */
  rowKey?: string | ((record: T) => Key);
  /** Carga inicial; mantiene oculto el estado vacío mientras se consulta. */
  loading?: boolean;
  /** Actualización de resultados por cambios de búsqueda o filtros. */
  updating?: boolean;
  /** Retraso antes de sustituir la tabla por su skeleton. */
  loadingDelay?: number;
  /** Habilita selección de filas. */
  selectable?: boolean;
  /** Claves seleccionadas, controladas por el consumidor. */
  selectedRowKeys?: Key[];
  /** Notifica los cambios de selección. */
  onSelectionChange?: (keys: Key[], rows: T[]) => void;
  /** Campo de ordenamiento controlado. */
  sortField?: string;
  /** Dirección de ordenamiento controlada. */
  sortOrder?: DataTableSortOrder;
  /** Notifica cambios de ordenamiento, especialmente para consultas al servidor. */
  onSortChange?: (field: string, order: DataTableSortOrder) => void;
  /** Orden inicial para datos locales. */
  defaultSort?: { field: string; order: Exclude<DataTableSortOrder, null> };
  /** Configuración opcional de paginación. Sin ella, la tabla no pagina. */
  pagination?: DataTablePaginationProps;
  /** Configuración de desplazamiento de Ant Design. */
  scroll?: TableProps<T>["scroll"];
  /** Mensaje mostrado cuando no hay registros. */
  emptyText?: string;
  /** Texto de la acción opcional del estado vacío. */
  emptyActionLabel?: string;
  /** Callback de la acción opcional del estado vacío. */
  onEmptyAction?: () => void;
  /** Clases adicionales para las filas. */
  rowClassName?: (record: T, index: number) => string;
  /** Clases adicionales para el contenedor visual de la tabla. */
  className?: string;
  /** Densidad visual de las filas. */
  size?: "small" | "middle" | "large";
}

interface SortState {
  field: string | null;
  order: DataTableSortOrder;
}

function readDataIndex(record: unknown, dataIndex: string): unknown {
  return dataIndex.split(".").reduce<unknown>((value, segment) => {
    if (value === null || typeof value !== "object") {
      return undefined;
    }

    return Reflect.get(value, segment);
  }, record);
}

function compareValues(left: unknown, right: unknown): number {
  if (Object.is(left, right)) return 0;
  if (left === null || left === undefined) return -1;
  if (right === null || right === undefined) return 1;

  const leftValue = left instanceof Date ? left.getTime() : left;
  const rightValue = right instanceof Date ? right.getTime() : right;

  if (typeof leftValue === "number" && typeof rightValue === "number") {
    return leftValue - rightValue;
  }

  if (typeof leftValue === "boolean" && typeof rightValue === "boolean") {
    return Number(leftValue) - Number(rightValue);
  }

  return String(leftValue).localeCompare(String(rightValue), undefined, {
    numeric: true,
    sensitivity: "base",
  });
}

function normalizeSortField<T>(sorter: SorterResult<T>): string | undefined {
  const { field } = sorter;
  if (typeof field === "string" || typeof field === "number") {
    return String(field);
  }
  if (Array.isArray(field)) {
    return field.map(String).join(".");
  }
  return undefined;
}

function areResetKeysEqual(previous: unknown, next: unknown): boolean {
  if (Object.is(previous, next)) return true;
  if (!Array.isArray(previous) || !Array.isArray(next) || previous.length !== next.length) {
    return false;
  }
  return previous.every((value, index) => Object.is(value, next[index]));
}

/**
 * Tabla genérica para datos locales o paginados por servidor.
 * En modo cliente ordena y pagina localmente; en modo servidor delega los cambios
 * mediante callbacks. La estructura y los estilos visuales de las filas se conservan.
 */
export function DataTable<T extends object>({
  columns,
  data,
  rowKey = "id",
  loading = false,
  updating = false,
  loadingDelay = DEFAULT_LOADING_DELAY_MS,
  selectable = false,
  selectedRowKeys = [],
  onSelectionChange,
  sortField,
  sortOrder,
  onSortChange,
  defaultSort,
  pagination,
  scroll,
  emptyText = "No se encontraron registros",
  emptyActionLabel,
  onEmptyAction,
  rowClassName,
  className = "",
  size = "middle",
}: DataTableProps<T>) {
  const isClientMode = pagination !== undefined && pagination.mode !== "server";
  const localSortingEnabled =
    isClientMode || (pagination === undefined && onSortChange === undefined);
  const isSortControlled = sortField !== undefined || sortOrder !== undefined;
  const hasPagination = pagination !== undefined;
  const isCurrentControlled = pagination?.current !== undefined;
  const isPageSizeControlled = pagination?.pageSize !== undefined;

  const [internalPage, setInternalPage] = useState(() => ({
    current: 1,
    resetKey: pagination?.resetKey,
  }));
  const [internalPageSize, setInternalPageSize] = useState(() => {
    const initialSize = pagination?.pageSize ?? pagination?.initialPageSize ?? 10;
    return Number.isFinite(initialSize) && initialSize > 0
      ? Math.max(1, Math.floor(initialSize))
      : 10;
  });
  const [internalSort, setInternalSort] = useState<SortState>(() => ({
    field: defaultSort?.field ?? null,
    order: defaultSort?.order ?? null,
  }));
  const previousResetKey = useRef(pagination?.resetKey);

  // La página local queda asociada a la clave para derivar reinicios sin escribir estado al renderizar.
  const localCurrent = areResetKeysEqual(
    internalPage.resetKey,
    pagination?.resetKey,
  )
    ? internalPage.current
    : 1;
  const currentPage = pagination?.current ?? localCurrent;
  const configuredPageSize = pagination?.pageSize ?? internalPageSize;
  const pageSize =
    Number.isFinite(configuredPageSize) && configuredPageSize > 0
      ? Math.max(1, Math.floor(configuredPageSize))
      : 10;
  const totalValue = isClientMode
    ? data.length
    : pagination?.total ?? data.length;
  const total =
    Number.isFinite(totalValue) && totalValue >= 0
      ? Math.floor(totalValue)
      : 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safeCurrent = Number.isFinite(currentPage)
    ? Math.min(Math.max(1, Math.floor(currentPage)), totalPages)
    : 1;
  const displayedPage = safeCurrent;
  const onPaginationChange = pagination?.onChange;
  const resetKey = pagination?.resetKey;

  const handlePaginationChange = useCallback(
    (nextPage: number, nextPageSize: number) => {
      if (!isCurrentControlled) {
        setInternalPage({ current: nextPage, resetKey });
      }
      if (!isPageSizeControlled) {
        setInternalPageSize(nextPageSize);
      }
      onPaginationChange?.(nextPage, nextPageSize);
    },
    [isCurrentControlled, isPageSizeControlled, onPaginationChange, resetKey],
  );

  // Solo el modo controlado debe pedir al consumidor que actualice la página.
  useEffect(() => {
    const resetRequested =
      hasPagination && !areResetKeysEqual(previousResetKey.current, resetKey);
    previousResetKey.current = resetKey;
    if (!isCurrentControlled) return;

    if (resetRequested && currentPage !== 1) {
      onPaginationChange?.(1, pageSize);
    } else if (!resetRequested && currentPage !== safeCurrent) {
      onPaginationChange?.(safeCurrent, pageSize);
    }
  }, [
    currentPage,
    hasPagination,
    isCurrentControlled,
    onPaginationChange,
    pageSize,
    resetKey,
    safeCurrent,
  ]);

  const activeSort: SortState = isSortControlled
    ? { field: sortField ?? null, order: sortOrder ?? null }
    : localSortingEnabled
      ? internalSort
      : { field: null, order: null };

  const sortedData = useMemo(() => {
    if (!localSortingEnabled || !activeSort.field || !activeSort.order) {
      return data;
    }

    const field = activeSort.field;
    const direction = activeSort.order === "ascend" ? 1 : -1;
    return data
      .map((record, index) => ({ record, index }))
      .sort((left, right) => {
        const compared = compareValues(
          readDataIndex(left.record, field),
          readDataIndex(right.record, field),
        );
        return compared === 0 ? left.index - right.index : compared * direction;
      })
      .map(({ record }) => record);
  }, [activeSort.field, activeSort.order, data, localSortingEnabled]);

  const visibleData = useMemo(() => {
    if (!isClientMode) return sortedData;
    const start = (displayedPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [displayedPage, isClientMode, pageSize, sortedData]);

  const antColumns: ColumnType<T>[] = useMemo(
    () =>
      columns.map((column) => {
        const canSort =
          column.sortable && (localSortingEnabled || onSortChange !== undefined);
        const useControlledOrder = isSortControlled || localSortingEnabled;

        return {
          key: column.key,
          title: column.title,
          dataIndex: column.dataIndex,
          render: column.render,
          width: column.width,
          align: column.align,
          fixed: column.fixed,
          ellipsis: column.ellipsis,
          sorter: canSort ? true : undefined,
          sortDirections: canSort ? ["ascend", "descend"] : undefined,
          sortOrder:
            canSort && useControlledOrder
              ? activeSort.field === column.dataIndex && activeSort.order
                ? activeSort.order
                : null
              : undefined,
        };
      }),
    [
      activeSort.field,
      activeSort.order,
      columns,
      isSortControlled,
      localSortingEnabled,
      onSortChange,
    ],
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
    const sorters = Array.isArray(sorter) ? sorter : [sorter];
    const activeSorter =
      sorters.find((item) => item.order !== undefined && item.order !== null) ??
      sorters.find((item) => item.field !== undefined) ??
      sorters[0];
    const field = activeSorter ? normalizeSortField(activeSorter) : undefined;
    const order = activeSorter?.order ?? null;
    const nextField = order === null ? null : field ?? null;

    if (localSortingEnabled && !isSortControlled) {
      setInternalSort({ field: nextField, order });
    }

    if (isClientMode && (field !== activeSort.field || order !== activeSort.order)) {
      handlePaginationChange(1, pageSize);
    }

    onSortChange?.(field ?? activeSort.field ?? "", order);
  };

  return (
    <div className="w-full space-y-1">
      <DelayedFallback
        active={updating || (loading && data.length === 0)}
        delay={loadingDelay}
        fallback={
          <DataTableSkeleton
            columns={columns.length}
            columnKeys={columns.map((column) => column.key)}
            columnWidths={columns.map((column) => column.width)}
            columnTitles={columns.map((column) => column.title)}
            rows={Math.min(pageSize, 6)}
            selectable={selectable}
          />
        }
      >
        <div className={`erp-data-table shadow-xs ${className}`}>
          <Table<T>
            columns={antColumns}
            dataSource={visibleData}
            rowKey={rowKey}
            loading={loading && data.length > 0}
            pagination={false}
            rowSelection={rowSelection}
            onChange={handleTableChange}
            scroll={scroll ?? { x: "max-content" }}
            size={size}
            rowClassName={rowClassName}
            locale={{
              emptyText:
                (loading || updating) && data.length === 0 ? null : (
                  <EmptyState
                    title={emptyText}
                    actionLabel={emptyActionLabel}
                    onAction={onEmptyAction}
                  />
                ),
            }}
          />
        </div>
      </DelayedFallback>

      {pagination && (
        <Pagination
          current={displayedPage}
          pageSize={pageSize}
          total={total}
          pageSizeOptions={pagination.pageSizeOptions}
          onChange={handlePaginationChange}
          showSizeChanger={pagination.showSizeChanger}
          showTotal={pagination.showTotal}
          className={pagination.className}
        />
      )}
    </div>
  );
}

import { Skeleton } from "@/shared/components/atoms/Skeleton";

export interface DataTableSkeletonProps {
  /** Número de columnas de la tabla real. */
  columns?: number;
  /** Anchos definidos en las columnas reales, cuando están disponibles. */
  columnWidths?: readonly (number | string | undefined)[];
  /** Número de filas visibles en la página actual. */
  rows?: number;
  /** Reserva la columna adicional de selección de filas. */
  selectable?: boolean;
}

/** Placeholder con la estructura visual de encabezados y filas de DataTable. */
export function DataTableSkeleton({
  columns = 5,
  columnWidths,
  rows = 5,
  selectable = false,
}: DataTableSkeletonProps) {
  const dataColumnCount =
    Number.isFinite(columns) && columns > 0
      ? Math.max(1, Math.floor(columns))
      : 1;
  const selectionColumnCount = selectable ? 1 : 0;
  const columnCount = dataColumnCount + selectionColumnCount;
  const rowCount =
    Number.isFinite(rows) && rows > 0 ? Math.max(1, Math.floor(rows)) : 1;

  return (
    <div
      className="w-full overflow-x-auto rounded-[var(--ui-radius-lg)] shadow-xs"
      role="status"
      aria-label="Cargando resultados de la tabla"
    >
      <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-[var(--ui-radius-lg)] border border-[var(--ui-border-soft)]">
        <thead>
          <tr>
            {Array.from({ length: columnCount }, (_, columnIndex) => {
              const isSelectionColumn = selectable && columnIndex === 0;
              const columnWidth =
                columnWidths?.[columnIndex - selectionColumnCount];

              return (
                <th
                  key={columnIndex}
                  className="border-b border-[var(--ui-border-soft)] bg-[var(--ui-bg-muted)] px-3.5 py-3 text-left"
                  style={
                    isSelectionColumn
                      ? { width: 44 }
                      : columnWidth === undefined
                        ? undefined
                        : { width: columnWidth }
                  }
                >
                  <Skeleton.Input
                    active
                    size="small"
                    style={{
                      width:
                        isSelectionColumn || columnWidth === undefined
                          ? `${55 + (columnIndex % 3) * 10}%`
                          : "70%",
                    }}
                  />
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rowCount }, (_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: columnCount }, (_, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`${
                    rowIndex === rowCount - 1 ? "border-b-0" : "border-b"
                  } border-[var(--ui-border-soft)] bg-[var(--ui-bg-surface)] px-3.5 py-3`}
                >
                  <Skeleton.Input
                    active
                    size="small"
                    style={{ width: `${60 + ((rowIndex + columnIndex) % 3) * 10}%` }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

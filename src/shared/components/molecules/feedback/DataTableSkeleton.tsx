import type { ReactNode } from "react";

import "./DataTableSkeleton.css";

export interface DataTableSkeletonProps {
  /** Número de columnas de la tabla real. */
  columns?: number;
  /** Claves de las columnas para identificar, por ejemplo, la columna de acciones. */
  columnKeys?: readonly string[];
  /** Anchos definidos en las columnas reales, cuando están disponibles. */
  columnWidths?: readonly (number | string | undefined)[];
  /** Títulos reales para mantener la estructura de la tabla durante la carga. */
  columnTitles?: readonly ReactNode[];
  /** Número de filas visibles en la página actual. */
  rows?: number;
  /** Reserva la columna adicional de selección de filas. */
  selectable?: boolean;
}

/** Placeholder temático que conserva encabezados y jerarquía visual de la tabla. */
export function DataTableSkeleton({
  columns = 5,
  columnKeys = [],
  columnWidths,
  columnTitles,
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
  const actionColumnIndex = columnKeys.findIndex((key) =>
    ["actions", "acciones"].includes(key.toLowerCase()),
  );

  return (
    <div
      className="data-table-skeleton"
      role="status"
      aria-label="Cargando resultados de la tabla"
    >
      <table className="data-table-skeleton__table">
        <thead>
          <tr>
            {Array.from({ length: columnCount }, (_, columnIndex) => {
              const isSelectionColumn = selectable && columnIndex === 0;
              const dataColumnIndex = columnIndex - selectionColumnCount;
              const columnTitle = columnTitles?.[dataColumnIndex];
              const columnWidth = columnWidths?.[dataColumnIndex];

              return (
                <th
                  key={columnIndex}
                  className="data-table-skeleton__heading"
                  style={
                    isSelectionColumn
                      ? { width: 44 }
                      : columnWidth === undefined
                        ? undefined
                        : { width: columnWidth }
                  }
                >
                  {isSelectionColumn ? (
                    <span className="data-table-skeleton__checkbox" />
                  ) : columnTitle !== undefined ? (
                    columnTitle
                  ) : (
                    <span
                      className="data-table-skeleton__bar data-table-skeleton__bar--medium"
                      aria-hidden="true"
                    />
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rowCount }, (_, rowIndex) => (
            <tr key={rowIndex}>
              {Array.from({ length: columnCount }, (_, columnIndex) => {
                const isSelectionColumn = selectable && columnIndex === 0;
                const dataColumnIndex = columnIndex - selectionColumnCount;
                const isActionColumn = dataColumnIndex === actionColumnIndex;

                return (
                  <td
                    key={columnIndex}
                    className="data-table-skeleton__cell"
                    aria-hidden="true"
                  >
                    {isSelectionColumn ? (
                      <span className="data-table-skeleton__checkbox" />
                    ) : isActionColumn ? (
                      <span className="data-table-skeleton__actions">
                        {Array.from({ length: 4 }, (_, actionIndex) => (
                          <span
                            key={actionIndex}
                            className="data-table-skeleton__action"
                          />
                        ))}
                      </span>
                    ) : dataColumnIndex === 0 ? (
                      <span className="data-table-skeleton__stack">
                        <span className="data-table-skeleton__bar data-table-skeleton__bar--medium" />
                        <span className="data-table-skeleton__bar data-table-skeleton__bar--long" />
                      </span>
                    ) : dataColumnIndex === 1 ? (
                      <span className="data-table-skeleton__badge" />
                    ) : (
                      <span
                        className={`data-table-skeleton__bar ${
                          (rowIndex + dataColumnIndex) % 3 === 0
                            ? "data-table-skeleton__bar--short"
                            : "data-table-skeleton__bar--medium"
                        }`}
                      />
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// src/shared/components/feedback/TableToolbar.tsx
//
// Toolbar rendered above the DataTable.
// Features:
//   · Lista/Cajas view toggle (optional)
//   · Search input (centered)
//   · Result counter "Mostrando X de Y resultados" with refresh button
//
// Design tokens per reference images:
//   · Active toggle: bg-main-2, text-secondary
//   · Inactive toggle: text-quaternary bg, text-tertiary
//   · Search: bg-main-1, border-light, text-secondary

//aqui esta ek list y grid SARA
import { memo } from "react";
import { Search, RefreshCw } from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────

export type ViewMode = "list" | "cards";

export interface TableToolbarProps {
  /** Current search value */
  searchValue: string;

  /** Fires on search input change */
  onSearchChange: (value: string) => void;

  /** Search placeholder text. Defaults to "Buscar" */
  searchPlaceholder?: string;

  /** Number of items currently shown */
  shownCount: number;

  /** Total number of items */
  totalCount: number;

  /** Fires when the refresh button is clicked */
  onRefresh?: () => void;

  /** Whether to show the Lista/Cajas toggle. Defaults to false */
  showViewToggle?: boolean;

  /** Current view mode */
  viewMode?: ViewMode;

  /** Fires when the view mode changes */
  onViewModeChange?: (mode: ViewMode) => void;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const TableToolbar = memo(function TableToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder = "Buscar",
  shownCount,
  totalCount,
  onRefresh,
}: TableToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2.5 sm:py-3 px-3 sm:px-4 md:px-6 w-full">
      {/* ── Left: Counter + Refresh ───────────────────────────────── */}
      <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto">
        <span
          className="text-xs sm:text-sm whitespace-nowrap"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Mostrando{" "}
          <span
            className="font-semibold"
            style={{ color: "var(--color-text-link)" }}
          >
            {String(shownCount).padStart(2, "0")}
          </span>{" "}
          de {totalCount} resultados
        </span>

        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh"
            title="Refrescar datos"
            className="
              flex items-center justify-center w-8 h-8
              transition-colors duration-150
              focus-visible:outline-none focus-visible:ring-2
            "
            style={
              {
                borderRadius: 0,
                color: "var(--color-text-tertiary)",
                border: "1px solid var(--color-border-light)",
                "--tw-ring-color": "var(--color-gray-500)",
              } as React.CSSProperties
            }
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor =
                "var(--color-text-quaternary)";
              e.currentTarget.style.color = "var(--color-text-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "var(--color-text-tertiary)";
            }}
          >
            <RefreshCw size={13} />
          </button>
        )}
      </div>

      {/* ── Right: Search ─────────────────────────────────────────── */}
      <div className="flex items-center gap-2 w-full sm:w-auto sm:flex-1 sm:max-w-md sm:ml-auto">
        <div
          className="flex flex-1 min-w-0 items-center gap-2 px-3 py-1.5"
          style={{
            borderRadius: "6px",
            border: "1px solid var(--color-border-light)",
            background: "var(--color-bg-main-1)",
          }}
        >
          <Search
            size={15}
            style={{ color: "var(--color-text-tertiary)", flexShrink: 0 }}
          />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="
              flex-1 bg-transparent border-none outline-none
              text-xs sm:text-sm placeholder:text-text-tertiary
            "
            style={{ color: "var(--color-text-secondary)" }}
            aria-label={searchPlaceholder}
          />
        </div>
      </div>


    </div>
  );
});

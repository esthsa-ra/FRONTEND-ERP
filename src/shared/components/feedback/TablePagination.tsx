// src/shared/components/feedback/TablePagination.tsx
//
// Centered pagination control with no background or borders.
// Page size options: 5, 10, 15, 25, 30.
// Used below every DataTable instance in the application.

import { memo, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CustomSelect } from "./CustomSelect";

// ─── Types ─────────────────────────────────────────────────────────────────

export interface TablePaginationProps {
  /** Current page (1-indexed) */
  currentPage: number;

  /** Items per page */
  pageSize: number;

  /** Total number of items */
  total: number;

  /** Fires when the page changes */
  onPageChange: (page: number) => void;

  /** Fires when the page size changes */
  onPageSizeChange: (size: number) => void;
}

const PAGE_SIZE_OPTIONS = [5, 10, 15, 25, 30];

// ─── Component ─────────────────────────────────────────────────────────────

export const TablePagination = memo(function TablePagination({
  currentPage,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
}: TablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handlePrev = useCallback(() => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  }, [currentPage, onPageChange]);

  const handleNext = useCallback(() => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  }, [currentPage, totalPages, onPageChange]);

  // Generate visible page numbers with ellipsis
  const getPageNumbers = (): (number | "ellipsis")[] => {
    const pages: (number | "ellipsis")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("ellipsis");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("ellipsis");
      pages.push(totalPages);
    }
    return pages;
  };

  if (total === 0) return null;

  return (
    <div className="flex items-center justify-between sm:justify-center gap-2 sm:gap-4 pt-3 pb-2 flex-wrap">
      {/* Page size selector */}
      <div className="flex items-center gap-2">
        <span
          className="text-xs"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          Filas:
        </span>
        <CustomSelect
          value={pageSize}
          onChange={(val) => {
            if (val) {
              onPageSizeChange(Number(val));
              onPageChange(1);
            }
          }}
          options={PAGE_SIZE_OPTIONS.map((size) => ({
            value: size,
            label: String(size),
          }))}
          className="min-w-[90px]"
        />
      </div>

      {/* Page navigation */}
      <div className="flex items-center gap-1 flex-wrap">
        {/* Prev */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="
            flex items-center justify-center w-8 h-8
            transition-colors duration-150
            focus-visible:outline-none focus-visible:ring-2
            disabled:opacity-30 disabled:cursor-not-allowed
          "
          style={
            {
              borderRadius: 0,
              color: "var(--color-text-secondary)",
              "--tw-ring-color": "var(--color-blue-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            if (currentPage > 1) {
              e.currentTarget.style.backgroundColor =
                "var(--color-text-quaternary)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <ChevronLeft size={16} />
        </button>

        {/* Page numbers */}
        {getPageNumbers().map((page, idx) =>
          page === "ellipsis" ? (
            <span
              key={`ellipsis-${idx}`}
              className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 text-xs"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              ···
            </span>
          ) : (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className="
                flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8
                text-xs font-medium
                transition-colors duration-150
                focus-visible:outline-none focus-visible:ring-2
              "
              style={{
                borderRadius: 0,
                background:
                  currentPage === page
                    ? "var(--color-blue-500)"
                    : "transparent",
                color:
                  currentPage === page
                    ? "var(--color-white)"
                    : "var(--color-text-secondary)",
                fontWeight: currentPage === page ? 600 : 400,
              }}
              onMouseEnter={(e) => {
                if (currentPage !== page) {
                  e.currentTarget.style.backgroundColor =
                    "var(--color-text-quaternary)";
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== page) {
                  e.currentTarget.style.backgroundColor = "transparent";
                }
              }}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          type="button"
          onClick={handleNext}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="
            flex items-center justify-center w-8 h-8
            transition-colors duration-150
            focus-visible:outline-none focus-visible:ring-2
            disabled:opacity-30 disabled:cursor-not-allowed
          "
          style={
            {
              borderRadius: 0,
              color: "var(--color-text-secondary)",
              "--tw-ring-color": "var(--color-blue-500)",
            } as React.CSSProperties
          }
          onMouseEnter={(e) => {
            if (currentPage < totalPages) {
              e.currentTarget.style.backgroundColor =
                "var(--color-text-quaternary)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
});

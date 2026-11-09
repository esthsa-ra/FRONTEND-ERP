import React from "react";
import { Pagination as AntPagination } from "antd";
import type { PaginationProps as AntPaginationProps } from "antd";

export interface PaginationProps extends AntPaginationProps {
  totalItems?: number;
  shownCount?: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  showSizeChanger = true,
  pageSizeOptions = [10, 20, 50, 100],
  showTotal = (total, range) => (
    <span className="text-xs text-[var(--ui-text-secondary)]">
      Mostrando <strong className="text-[var(--ui-primary)]">{range[0]}-{range[1]}</strong> de <strong>{total}</strong>
    </span>
  ),
  className = "",
  ...props
}) => {
  return (
    <div className="flex items-center justify-between flex-wrap gap-3 py-2 w-full">
      <AntPagination
        showSizeChanger={showSizeChanger}
        pageSizeOptions={pageSizeOptions}
        showTotal={showTotal}
        className={`w-full flex justify-end items-center flex-wrap gap-2 ${className}`}
        {...props}
      />
    </div>
  );
};


import React from "react";
import { Skeleton } from "@/shared/components/atoms/Skeleton";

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
};


import React from "react";
import { StatCard, type StatCardProps } from "@/shared/components/molecules/data-display/StatCard";
import { CardSkeleton } from "@/shared/components/molecules/feedback/AppSkeleton";

export interface StatCardGridProps {
  cards: (StatCardProps & { id?: string | number })[];
  loading?: boolean;
  columns?: 2 | 3 | 4;
  className?: string;
}

export const StatCardGrid: React.FC<StatCardGridProps> = ({
  cards,
  loading = false,
  columns = 4,
  className = "",
}) => {
  if (loading) {
    return <CardSkeleton count={cards.length || 4} />;
  }

  if (cards.length === 0) return null;

  const colClasses = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <div className={`grid ${colClasses} gap-4 w-full ${className}`}>
      {cards.map((card, index) => (
        <StatCard key={card.id ?? index} {...card} />
      ))}
    </div>
  );
};


/** Mismas alturas que la tabla real para evitar saltos de layout. */
export function TableSkeleton({ rows = 6, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div role="status" aria-label="Cargando datos" className="space-y-2">
      <div className="h-10 animate-pulse rounded-control bg-line" />
      {Array.from({ length: rows }, (_, row) => (
        <div key={row} className="grid gap-3" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: columns }, (_, col) => (
            <div key={col} className="h-9 animate-pulse rounded-control bg-line/60" />
          ))}
        </div>
      ))}
    </div>
  );
}

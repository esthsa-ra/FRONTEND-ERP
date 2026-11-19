//src/app/router/PageFallback.tsx
//funcion PageFallback: Componente de fallback para Suspense que se muestra mientras se cargan 
// las páginas en lazy.
/** Fallback de Suspense para páginas en lazy. Provisional: usará PageSkeleton de shared/ui (Fase 8). */
export function PageFallback() {
  return (
    <div role="status" aria-label="Cargando" className="space-y-4">
      <div className="h-8 w-1/3 animate-pulse rounded-control bg-line" />
      <div className="h-64 animate-pulse rounded-card bg-line" />
    </div>
  );
}

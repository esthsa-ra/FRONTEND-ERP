import { useEffect, useState, type ReactNode } from "react";

export const DEFAULT_LOADING_DELAY_MS = 200;

interface DelayedFallbackProps {
  /** Mantiene el contenido actual mientras la carga siga dentro del retraso. */
  active: boolean;
  /** Milisegundos antes de sustituir el contenido por el fallback. */
  delay?: number;
  /** Interfaz que se muestra cuando la carga supera el retraso. */
  fallback: ReactNode;
  /** Clases del contenedor superpuesto. */
  className?: string;
  /** Clases del contenido que se mantiene montado durante la actualización. */
  contentClassName?: string;
  children: ReactNode;
}

/**
 * Evita mostrar placeholders en solicitudes rápidas y cancela el temporizador
 * cuando la carga termina antes de que el fallback llegue a mostrarse.
 */
export function DelayedFallback({
  active,
  delay = DEFAULT_LOADING_DELAY_MS,
  fallback,
  className = "",
  contentClassName = "",
  children,
}: DelayedFallbackProps) {
  const safeDelay = Number.isFinite(delay) ? Math.max(0, delay) : DEFAULT_LOADING_DELAY_MS;

  // Ambos estados comparten celda para mantener montado el contenido mientras aparece el fallback.
  return (
    <div
      className={`grid w-full ${className}`.trim()}
      aria-busy={active}
    >
      <div
        className={`min-w-0 ${contentClassName}`.trim()}
        style={{ gridArea: "1 / 1" }}
      >
        {children}
      </div>
      {active && (
        <DelayedFallbackTimer
          key={safeDelay}
          delay={safeDelay}
          fallback={fallback}
        />
      )}
    </div>
  );
}

interface DelayedFallbackTimerProps {
  delay: number;
  fallback: ReactNode;
}

function DelayedFallbackTimer({
  delay,
  fallback,
}: DelayedFallbackTimerProps) {
  const [hasElapsed, setHasElapsed] = useState(delay === 0);

  useEffect(() => {
    if (hasElapsed) return;

    const timerId = window.setTimeout(() => setHasElapsed(true), delay);
    return () => window.clearTimeout(timerId);
  }, [delay, hasElapsed]);

  return hasElapsed ? (
    <div
      className="pointer-events-auto z-10 min-w-0 bg-[var(--ui-bg-surface)]"
      style={{ gridArea: "1 / 1" }}
    >
      {fallback}
    </div>
  ) : null;
}

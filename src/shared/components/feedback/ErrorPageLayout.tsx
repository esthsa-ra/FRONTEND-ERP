// src/shared/components/ui/ErrorPageLayout.tsx
//
// Caparazón de diseño compartido para todas las páginas de error de pantalla completa (404, 403, 500, …).
//
// Este componente posee el fondo, la cuadrícula de dos columnas y el
// sistema consistente de animación/espaciado/tipografía. Cada página de error simplemente
// pasa su propia ilustración y copia a través de props + children.
//
// Uso:
//   <ErrorPageLayout
//     code="404"
//     title="Página no encontrada"
//     description="Lo sentimos, la página que buscas no existe."
//     illustration={<MyIllustration />}
//     primaryAction={{ label: "Ir al Panel", onClick: () => navigate(APP_ROUTES.DASHBOARD.ROOT) }}
//     secondaryAction={{ label: "Volver", onClick: () => navigate(-1) }}
//   />

import { memo } from "react";

// ─── Fotogramas clave (inyectados una sola vez) ─────────────────────────────────────────────

const KEYFRAMES = `
  @keyframes ep-fade-up {
    from { opacity:0; transform:translateY(20px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes ep-float {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-14px); }
  }
  @keyframes ep-orbit-slow {
    to { transform: rotate(360deg); }
  }
  @keyframes ep-pulse-ring {
    0%    { transform: scale(0.92); opacity: 0.5; }
    50%   { transform: scale(1.08); opacity: 0.12; }
    100%  { transform: scale(0.92); opacity: 0.5; }
  }
  @keyframes ep-scanline {
    0%   { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
  @keyframes ep-blink {
    0%,100% { opacity:1; } 50% { opacity:0; }
  }
`;

let kfInjected = false;
function injectKeyframes() {
  if (kfInjected) return;
  const s = document.createElement("style");
  s.textContent = KEYFRAMES;
  document.head.appendChild(s);
  kfInjected = true;
}

// ─── Tipos ─────────────────────────────────────────────────────────────────────

export interface ErrorPageAction {
  label: string;
  onClick: () => void;
}

export interface ErrorPageLayoutProps {
  /** El código de error numérico mostrado en texto grande */
  code: string;

  /** Título corto y en negrita */
  title: string;

  /** Descripción de una o dos oraciones */
  description: string;

  /** Ilustración SVG / JSX colocada en la columna derecha */
  illustration: React.ReactNode;

  /** Botón CTA principal (p. ej. "Ir al Panel") */
  primaryAction: ErrorPageAction;

  /** Botón de enlace secundario opcional (p. ej. "Volver") */
  secondaryAction?: ErrorPageAction;

  /**
   * Color de acento para el gradiente del código de error y resplandor.
   * Por defecto es cian (carga/neutro) — anula a rosa para páginas de peligro.
   * Debe ser una variable CSS existente.
   */
  accentColor?: string;

  /** Acento secundario para el gradiente. Por defecto es azul. */
  accentColorSecondary?: string;
}

// ─── Componente ─────────────────────────────────────────────────────────────────────

export const ErrorPageLayout = memo(function ErrorPageLayout({
  code,
  title,
  description,
  illustration,
  primaryAction,
  secondaryAction,
  accentColor = "var(--color-cyan-500)",
  accentColorSecondary = "var(--color-blue-500)",
}: ErrorPageLayoutProps) {
  // Inyectar fotogramas clave en el primer renderizado
  if (typeof document !== "undefined") injectKeyframes();

  return (
    <div
      role="main"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      style={{ background: "var(--color-bg-main-2)" }}
    >
      {/* ── Cuadrícula de fondo decorativo ──────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-text-primary) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-text-primary) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── Blobs de resplandor ambiental ──────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          width: 520,
          height: 520,
          borderRadius: "50%",
          top: "-120px",
          right: "-60px",
          background: `radial-gradient(circle, ${accentColor === "var(--color-cyan-500)" ? "var(--color-cyan-20)" : "var(--color-pink-20)"} 0%, transparent 70%)`,
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          width: 360,
          height: 360,
          borderRadius: "50%",
          bottom: "-80px",
          left: "-40px",
          background:
            "radial-gradient(circle, var(--color-blue-20) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* ── Cuadrícula de contenido principal ───────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-16 flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
        {/* ── Columna izquierda: copia ───────────────────────────────────────── */}
        <div
          className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
          style={{ animation: "ep-fade-up 0.6s ease both" }}
        >
          {/* Código de error */}
          <div
            aria-label={`Error ${code}`}
            className="font-black leading-none select-none mb-6"
            style={{
              fontSize: "clamp(7rem, 16vw, 13rem)",
              background: `linear-gradient(135deg, ${accentColor} 0%, ${accentColorSecondary} 50%, var(--color-purple-500) 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: `drop-shadow(0 0 32px ${accentColor === "var(--color-cyan-500)" ? "var(--color-cyan-20)" : "var(--color-pink-20)"})`,
              letterSpacing: "-0.04em",
            }}
          >
            {code}
          </div>

          {/* Título */}
          <h1
            className="font-bold mb-4 leading-tight"
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              color: "var(--color-text-primary)",
              animation: "ep-fade-up 0.6s 0.1s ease both",
            }}
          >
            {title}
          </h1>

          {/* Descripción */}
          <p
            className="max-w-md mb-10 leading-relaxed"
            style={{
              fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
              color: "var(--color-text-secondary)",
              animation: "ep-fade-up 0.6s 0.2s ease both",
            }}
          >
            {description}
          </p>

          {/* Acciones */}
          <div
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
            style={{ animation: "ep-fade-up 0.6s 0.3s ease both" }}
          >
            {/* Botón principal */}
            <button
              type="button"
              onClick={primaryAction.onClick}
              className="
                inline-flex items-center justify-center gap-2
                px-5 sm:px-6 min-h-[44px] text-xs sm:text-sm font-semibold
                transition-all duration-200
                focus-visible:outline-none focus-visible:ring-2
              "
              style={
                {
                  borderRadius: 0,
                  background: accentColor,
                  color: "var(--color-white)",
                  border: "1px solid transparent",
                  "--tw-ring-color": accentColor,
                } as React.CSSProperties
              }
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "0.88";
                el.style.transform = "translateY(-2px)";
                el.style.boxShadow = `0 8px 24px ${accentColor === "var(--color-cyan-500)" ? "var(--color-cyan-20)" : "var(--color-pink-20)"}`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.opacity = "1";
                el.style.transform = "none";
                el.style.boxShadow = "none";
              }}
            >
              {primaryAction.label}
            </button>

            {/* Botón secundario */}
            {secondaryAction && (
              <button
                type="button"
                onClick={secondaryAction.onClick}
                className="
                  inline-flex items-center justify-center gap-2
                  px-5 sm:px-6 min-h-[44px] text-xs sm:text-sm font-medium
                  transition-all duration-200
                  focus-visible:outline-none focus-visible:ring-2
                "
                style={
                  {
                    borderRadius: 0,
                    color: "var(--color-text-secondary)",
                    border: "1px solid var(--color-border-light)",
                    background: "transparent",
                    "--tw-ring-color": "var(--color-gray-500)",
                  } as React.CSSProperties
                }
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "var(--color-gray-20)";
                  el.style.borderColor = "var(--color-gray-500)";
                  el.style.color = "var(--color-text-primary)";
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "transparent";
                  el.style.borderColor = "var(--color-border-light)";
                  el.style.color = "var(--color-text-secondary)";
                  el.style.transform = "none";
                }}
              >
                {secondaryAction.label}
              </button>
            )}
          </div>
        </div>

        {/* ── Columna derecha: ilustración ──────────────────────────── */}
        <div
          className="flex-1 flex items-center justify-center"
          style={{
            animation: "ep-float 5s ease-in-out infinite",
            maxWidth: "520px",
            width: "100%",
          }}
        >
          {illustration}
        </div>
      </div>
    </div>
  );
});

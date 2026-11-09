// src/shared/components/feedback/GlobalLoader.tsx
//
// Full-screen application-level loading screen.
//
// Use ONLY for global loading states:
//   · App initialisation / auth validation
//   · Route-level lazy loading
//   · Global mutations that block the whole UI
//
// DO NOT use this for:
//   · Button loading states  (use the spinner inside the button)
//   · Table / list loading   (use the DataTable skeleton)
//   · Partial page loaders   (use inline spinners)
//
// Design language: futuristic · minimal · fluid
// Dominant color:  cyan  (--color-cyan-500) — represents "Loading" per REGLACOLORES.md
// Secondary:       blue  (--color-blue-500), purple (--color-purple-500)

import { memo, useEffect, useRef } from "react";

// ─── Keyframe CSS injected once into <head> ────────────────────────────────
// We keep animations in a <style> tag so Tailwind's JIT doesn't purge them
// and we avoid adding a CSS file for a single component.
const LOADER_KEYFRAMES = `
  @keyframes gl-spin-cw  { to { transform: rotate(360deg); } }
  @keyframes gl-spin-ccw { to { transform: rotate(-360deg); } }
  @keyframes gl-pulse    { 0%,100%{ transform:scale(1);   opacity:.7; }
                           50%     { transform:scale(1.18); opacity:1;  } }
  @keyframes gl-glow     { 0%,100%{ opacity:.45; } 50%{ opacity:1; } }
  @keyframes gl-orbit    { to { transform: rotate(360deg) translateX(52px) rotate(-360deg); } }
  @keyframes gl-orbit2   { to { transform: rotate(-360deg) translateX(76px) rotate(360deg); } }
  @keyframes gl-orbit3   { to { transform: rotate(360deg) translateX(100px) rotate(-360deg); } }
  @keyframes gl-fade-in  { from { opacity:0; transform:translateY(6px); }
                           to   { opacity:1; transform:translateY(0);    } }
`;

let keyframesInjected = false;

function injectKeyframes() {
  if (keyframesInjected) return;
  const style = document.createElement("style");
  style.textContent = LOADER_KEYFRAMES;
  document.head.appendChild(style);
  keyframesInjected = true;
}

// ─── Component ─────────────────────────────────────────────────────────────

export const GlobalLoader = memo(function GlobalLoader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    injectKeyframes();
    // Lock body scroll while loader is visible
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      ref={ref}
      role="status"
      aria-label="Cargando aplicación"
      aria-live="polite"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "var(--color-bg-main-2)" }}
    >
      {/* ── Visual loader ─────────────────────────────────────────────── */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: 220, height: 220 }}
      >
        {/* ── Ambient glow behind everything ──────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 160,
            height: 160,
            background:
              "radial-gradient(circle, var(--color-cyan-20) 0%, transparent 70%)",
            animation: "gl-glow 2.4s ease-in-out infinite",
            filter: "blur(18px)",
          }}
        />

        {/* ── Ring 1 — outer, spins clockwise, dashed ─────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 200,
            height: 200,
            border: "1.5px dashed var(--color-cyan-20)",
            animation: "gl-spin-cw 12s linear infinite",
          }}
        />

        {/* ── Ring 2 — mid, spins counter-clockwise, solid thin ────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 168,
            height: 168,
            border: "1px solid var(--color-blue-20)",
            animation: "gl-spin-ccw 8s linear infinite",
          }}
        />

        {/* ── Arc 1 — spins CW, colored leading edge ───────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 148,
            height: 148,
            border: "2.5px solid transparent",
            borderTopColor: "var(--color-cyan-500)",
            borderRightColor: "var(--color-cyan-20)",
            animation: "gl-spin-cw 1.4s cubic-bezier(0.4,0,0.2,1) infinite",
            filter: "drop-shadow(0 0 6px var(--color-cyan-500))",
          }}
        />

        {/* ── Arc 2 — spins CCW, blue accent ───────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 120,
            height: 120,
            border: "2px solid transparent",
            borderBottomColor: "var(--color-blue-500)",
            borderLeftColor: "var(--color-blue-20)",
            animation: "gl-spin-ccw 2.2s cubic-bezier(0.4,0,0.2,1) infinite",
            filter: "drop-shadow(0 0 4px var(--color-blue-500))",
          }}
        />

        {/* ── Arc 3 — fastest, purple accent ───────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 92,
            height: 92,
            border: "1.5px solid transparent",
            borderTopColor: "var(--color-purple-500)",
            animation: "gl-spin-cw 0.9s linear infinite",
            opacity: 0.7,
          }}
        />

        {/* ── Orbiting dot 1 ───────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute"
          style={{ animation: "gl-orbit 3s linear infinite" }}
        >
          <div
            className="rounded-full"
            style={{
              width: 6,
              height: 6,
              background: "var(--color-cyan-500)",
              boxShadow: "0 0 8px 2px var(--color-cyan-500)",
            }}
          />
        </div>

        {/* ── Orbiting dot 2 ───────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute"
          style={{ animation: "gl-orbit2 5s linear infinite" }}
        >
          <div
            className="rounded-full"
            style={{
              width: 4,
              height: 4,
              background: "var(--color-blue-500)",
              boxShadow: "0 0 6px 1px var(--color-blue-500)",
            }}
          />
        </div>

        {/* ── Orbiting dot 3 (outer) ───────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute"
          style={{ animation: "gl-orbit3 7s linear infinite reverse" }}
        >
          <div
            className="rounded-full"
            style={{
              width: 3,
              height: 3,
              background: "var(--color-purple-500)",
              opacity: 0.8,
            }}
          />
        </div>

        {/* ── Core — pulsing filled circle ─────────────────────────────── */}
        <div
          aria-hidden="true"
          className="absolute rounded-full"
          style={{
            width: 40,
            height: 40,
            background:
              "radial-gradient(circle at 35% 35%, var(--color-cyan-500), var(--color-blue-500) 60%, var(--color-purple-500))",
            boxShadow:
              "0 0 20px 4px var(--color-cyan-20), 0 0 40px 8px var(--color-blue-20)",
            animation: "gl-pulse 2s ease-in-out infinite",
          }}
        />
      </div>

      {/* ── Label ─────────────────────────────────────────────────────── */}
      <p
        className="mt-8 text-sm font-medium tracking-widest uppercase"
        style={{
          color: "var(--color-text-secondary)",
          animation: "gl-fade-in 0.6s ease forwards",
          letterSpacing: "0.18em",
        }}
      >
        Cargando...
      </p>
    </div>
  );
});

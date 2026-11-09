import { Moon, RotateCcw, Sun } from "lucide-react";

import { AppearanceOptionGroup } from "../components/AppearanceOptionGroup";
import {
  ACCENT_OPTIONS,
  FONT_OPTIONS,
  FONT_PREVIEW_PX,
  RADIUS_OPTIONS,
  THEME_OPTIONS,
} from "../config/appearance.config";
import { useAppearance } from "../hooks/useAppearance";

export default function AppearancePage() {
  const { theme, accent, radius, font, setAppearance, reset, isDefault } = useAppearance();

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-content">Preferencias personales</h1>
          <p className="mt-1 text-sm text-muted">
            Apariencia del sistema. Se guarda en este navegador y se aplica al instante.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          disabled={isDefault}
          className="flex items-center gap-2 rounded-control border border-line px-3 py-1.5 text-sm text-content transition-colors hover:border-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw size={14} /> Restablecer
        </button>
      </header>

      <AppearanceOptionGroup
        legend="Tema"
        description="Claro u oscuro. No cambia el color principal."
        name="theme"
        value={theme}
        options={THEME_OPTIONS}
        onChange={(value) => setAppearance({ theme: value })}
        renderPreview={(value) => (value === "light" ? <Sun size={24} /> : <Moon size={24} />)}
      />

      <AppearanceOptionGroup
        legend="Color principal"
        description="Botones, enlaces y elementos activos."
        name="accent"
        value={accent}
        options={ACCENT_OPTIONS}
        onChange={(value) => setAppearance({ accent: value })}
        // data-accent en el elemento "reescribe" --accent solo ahí: muestra el color sin cambiar el tema global
        renderPreview={(value) => <span data-accent={value} className="block size-8 rounded-full bg-accent" />}
      />

      <AppearanceOptionGroup
        legend="Estilo de bordes"
        description="Qué tan redondeados se ven botones, campos y tarjetas."
        name="radius"
        value={radius}
        options={RADIUS_OPTIONS}
        onChange={(value) => setAppearance({ radius: value })}
        renderPreview={(value) => (
          <span
            data-radius={value}
            className="block h-8 w-14 rounded-control border-2 border-accent bg-accent/10"
          />
        )}
      />

      <AppearanceOptionGroup
        legend="Tamaño de letra"
        description="Escala el texto de todo el sistema."
        name="font"
        value={font}
        options={FONT_OPTIONS}
        onChange={(value) => setAppearance({ font: value })}
        renderPreview={(value) => (
          <span style={{ fontSize: FONT_PREVIEW_PX[value] }} className="font-semibold text-content">
            Aa
          </span>
        )}
      />

      <section aria-label="Vista previa" className="rounded-card border border-line bg-surface p-5">
        <h2 className="mb-3 text-base font-semibold text-content">Vista previa</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="rounded-control bg-accent px-4 py-2 text-sm font-medium text-on-accent">
            Botón principal
          </button>
          <input
            readOnly
            value="Campo de texto"
            aria-label="Ejemplo de campo de texto"
            className="rounded-control border border-line bg-app px-3 py-2 text-sm text-content"
          />
          <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Etiqueta</span>
        </div>
      </section>
    </div>
  );
}

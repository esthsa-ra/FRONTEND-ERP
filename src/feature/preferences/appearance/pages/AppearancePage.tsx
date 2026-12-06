import { Moon, RotateCcw, Sun } from "lucide-react";

import { AppearanceOptionGroup } from "../components/AppearanceOptionGroup";
import {
  ACCENT_OPTIONS,
  ACCENT_PREVIEW_COLORS,
  ACCENT_PREVIEW_SECONDARY_COLORS,
  BORDER_OPTIONS,
  FONT_OPTIONS,
  FONT_PREVIEW_PX,
  RADIUS_OPTIONS,
  RADIUS_PREVIEW_PX,
  THEME_OPTIONS,
} from "../config/appearance.config";
import { useAppearance } from "../hooks/useAppearance";

export default function AppearancePage() {
  const { theme, accent, radius, font, border, setAppearance, reset, isDefault } = useAppearance();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-foreground">Preferencias personales</h1>
          <p className="mt-1 text-sm text-text-muted">
            Personaliza el tema y la apariencia del sistema. Los cambios se guardan en este navegador y se aplican al instante.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          disabled={isDefault}
          className="flex items-center gap-2 rounded-md border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:border-primary disabled:cursor-not-allowed disabled:opacity-50"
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
        description="Elige una combinación: el primer color destaca acciones y el segundo complementa detalles."
        name="accent"
        value={accent}
        options={ACCENT_OPTIONS}
        onChange={(value) => setAppearance({ accent: value })}
        renderPreview={(value) => (
          <span aria-hidden="true" className="flex items-center">
            <span
              className="z-10 block size-8 rounded-full ring-2 ring-background"
              style={{ backgroundColor: ACCENT_PREVIEW_COLORS[value] }}
            />
            <span
              className="-ml-2 block size-6 rounded-full ring-2 ring-background"
              style={{ backgroundColor: ACCENT_PREVIEW_SECONDARY_COLORS[value] }}
            />
          </span>
        )}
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
            aria-hidden="true"
            className="block h-8 w-14 border-2 border-primary bg-primary/10"
            style={{ borderRadius: RADIUS_PREVIEW_PX[value] }}
          />
        )}
      />

      <AppearanceOptionGroup
        legend="Visibilidad de bordes"
        description="Elige si los contornos de los componentes se ocultan, suavizan o resaltan."
        name="border"
        value={border}
        options={BORDER_OPTIONS}
        onChange={(value) => setAppearance({ border: value })}
        renderPreview={(value) => (
          <span
            aria-hidden="true"
            className="block h-8 w-14 rounded-md bg-background"
            style={{
              borderStyle: value === "none" ? "none" : "solid",
              borderWidth: value === "none" ? 0 : 2,
              borderColor: value === "strong" ? "var(--ui-border-strong)" : "var(--ui-border-soft)",
            }}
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
          <span style={{ fontSize: FONT_PREVIEW_PX[value] }} className="font-semibold text-foreground">
            Aa
          </span>
        )}
      />

      <section aria-label="Vista previa" className="rounded-lg border border-border bg-surface p-5">
        <h2 className="mb-3 text-base font-semibold text-foreground">Vista previa</h2>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-contrast">
            Botón principal
          </button>
          <input
            readOnly
            value="Campo de texto"
            aria-label="Ejemplo de campo de texto"
            className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
          />
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Etiqueta</span>
          <span className="rounded-full bg-secondary-soft px-3 py-1 text-xs font-medium text-secondary">Complementario</span>
        </div>
      </section>
    </div>
  );
}

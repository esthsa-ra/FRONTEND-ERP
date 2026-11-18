/**
 * Clases base con tokens. PROVISIONAL: al integrar tus átomos (Button, Input) estas constantes
 * se reemplazan por ellos sin tocar las features.
 */
const btn =
  "inline-flex items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60";

export const ui = {
  btnPrimary: `${btn} bg-accent text-on-accent hover:opacity-90`,
  btnSecondary: `${btn} border border-line bg-surface text-content hover:border-accent`,
  btnDanger: `${btn} bg-red-600 text-white hover:bg-red-700`,
  btnIcon:
    "grid size-8 place-items-center rounded-control text-muted transition-colors hover:bg-line/50 hover:text-content focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50",
  input:
    "w-full rounded-control border border-line bg-app px-3 py-2 text-sm text-content outline-none transition-colors placeholder:text-muted focus:border-accent aria-[invalid=true]:border-red-500",
  label: "mb-1 block text-sm font-medium text-content",
  error: "mt-1 text-xs text-red-600",
} as const;

const ABSOLUTE_URL = /^(https?:|data:|blob:)/i;

function getFilesBase(): string {
  const explicit = import.meta.env.VITE_FILES_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  try {
    return new URL(import.meta.env.VITE_API_URL, window.location.origin).origin;
  } catch {
    return "";
  }
}

/**
 * Convierte una ruta del backend ("storage/fotos/a.jpg") en URL absoluta.
 * Si tus archivos viven en otra base, define VITE_FILES_URL en .env.
 */
export function resolveFileUrl(path?: string | null): string | null {
  if (!path) return null;
  if (ABSOLUTE_URL.test(path)) return path;
  return `${getFilesBase()}/${path.replace(/^\/+/, "")}`;
}

//src/shared/lib/file-url.utils.ts
//funcion file-url.utils: Proporciona funciones utilitarias para manejar URLs de archivos en la aplicación. 
//Incluye funciones para resolver rutas de archivos relativas a URLs absolutas, facilitando el acceso a recursos 
//almacenados en el backend o en ubicaciones externas.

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

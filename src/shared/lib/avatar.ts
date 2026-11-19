//src/shared/lib/avatar.ts
//funcion avatar: Proporciona una función para generar iniciales a partir de un nombre completo. 
//Esta función es útil para crear avatares de usuario cuando no se dispone de una imagen, 
//mostrando las iniciales del nombre del usuario en su lugar.

/** "Admin Del Sistema" → "AD" */
export function getInitials(name: string, max = 2): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, max)
    .map((word) => word[0]?.toUpperCase() ?? "");
  return letters.join("") || "?";
}

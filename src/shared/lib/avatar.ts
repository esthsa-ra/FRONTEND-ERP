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

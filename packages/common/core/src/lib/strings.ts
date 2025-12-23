export function toInitials(name: string | undefined | null): string {
  if (!name) return "CN";
  const words = name.split(" ").map((val) => val[0]);

  return words
    .slice(0, 2)
    .reduce((a, b) => a + b, "")
    .toUpperCase();
}

// Removes the locale from the path /es/dashboard -> /dashboard
export function removeLocaleFromPath(path: string) {
  return path.slice(path.indexOf("/", 1));
}

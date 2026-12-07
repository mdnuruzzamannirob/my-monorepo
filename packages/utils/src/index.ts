export function formatOrderId(id: number): string {
  return `ECOM-${String(id).padStart(8, "0")}`;
}

export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

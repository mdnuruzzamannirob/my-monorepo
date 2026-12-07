export function formatOrderId(id: number): string {
  return `ORD-${String(id).padStart(6, "0")}`;
}

export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatOrderId(id: number): string {
  return `ORD-${String(id).padStart(6, "0")}`;
}

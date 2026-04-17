export function isDateValue(value: unknown): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    !(value instanceof Date)
  ) {
    return false;
  }
  return !isNaN(new Date(value as string | number | Date).getTime());
}

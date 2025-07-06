export function isDateValue(value: any): boolean {
  return !isNaN(new Date(value).getTime());
}

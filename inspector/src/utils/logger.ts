type Stringable = string | number | boolean | null | undefined;

function format(parts: Stringable[]): string {
  return parts.map(p => (p === undefined ? "" : String(p))).join(" ");
}

export function print(...parts: Stringable[]): void {
  process.stdout.write(format(parts) + "\n");
}

export function printError(...parts: Stringable[]): void {
  process.stderr.write(format(parts) + "\n");
}

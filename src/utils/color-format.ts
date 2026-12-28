import {type AnyColor, colordx, type ColorFormat, type OklchColor} from "@colordx/core";

export const SUPPORTED_COLOR_FORMATS = [
  "hex",
  "hsl",
  "oklab",
  "oklch",
  "rgb",
] as const satisfies readonly ColorFormat[];

export type SupportedColorFormat = (typeof SUPPORTED_COLOR_FORMATS)[number];

export const SUPPORTED_COLOR_FORMAT_LABELS = {
  hex: "Hex",
  hsl: "HSL",
  oklab: "OkLab",
  oklch: "OkLCH",
  rgb: "RGB",
} as const satisfies Record<SupportedColorFormat, string>;

export function formatColorAs(color: AnyColor, format: SupportedColorFormat): string {
  const source = colordx(color);

  switch (format) {
    case 'hex':
      return source.toHex();
    case 'rgb':
      return source.toRgbString();
    case 'hsl':
      return source.toHslString();
    case 'oklab':
      return source.toOklabString();
    case 'oklch':
      return source.toOklchString();
    default:
      return "Unsupported";
  }
}

export function toCssVarName(input: string, fallback = "var"): string {
  const sanitized = input
  // Split camelCase or PascalCase boundaries (e.g., "bgColor" -> "bg-Color", "HTMLParser" -> "HTML-Parser")
  .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
  .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
  // Convert to lowercase
  .toLowerCase()
  // Replace any character that isn't a-z, 0-9, or underscore with a hyphen
  .replace(/[^a-z0-9_]+/g, "-")
  // Collapse consecutive hyphens into a single hyphen
  .replace(/-+/g, "-")
  // Strip leading or trailing hyphens
  .replace(/^-+|-+$/g, "");

  // Handle empty results (e.g., input was "$$$" or "") or the CSS-reserved "--initial" name
  if (!sanitized || sanitized === "initial") {
    return fallback;
  }

  return sanitized;
}

export function parseCssColor(input: string): { name?: string; color: OklchColor } {
  const trimmed = input?.trim();
  if (!trimmed) {
    throw new Error("Input must not be blank");
  }

  const variableFormat = /^--([a-zA-Z0-9_-]+)\s*:\s*([^;]+?)\s*;?$/;
  const match = trimmed.match(variableFormat);

  // If it's a CSS variable, extract the name (without leading "--") and value
  const parsedName = match ? match[1] : undefined;
  const rawColor = match ? match[2] : trimmed.replace(/;$/, "").trim();

  if (!colordx(rawColor).isValid()) {
    throw new Error(`Invalid CSS color or variable format: "${input}"`);
  }

  return { name: parsedName, color: colordx(rawColor).toOklch() };
}

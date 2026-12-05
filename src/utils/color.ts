/**
 * Generates a random hex color code.
 */
export function getRandomHexCode(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

/**
 * Derives a suitable foreground color for a given background color.
 *
 * @param bgHexCode the hex code of the background color
 * @param minLuminance the minimum luminance of the foreground color
 * @param maxLuminance the maximum luminance of the foreground color
 */
export function getFgFromBg(bgHexCode: string, minLuminance: number = 0.05, maxLuminance: number = 0.95) {
  // Remove the hash if present
  bgHexCode = bgHexCode.replace(/^#/, '');

  // Parse r, g, b values and normalize them to [0, 1]
  const r = parseInt(bgHexCode.substring(0, 2), 16) / 255;
  const g = parseInt(bgHexCode.substring(2, 4), 16) / 255;
  const b = parseInt(bgHexCode.substring(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    // Calculate Saturation
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);

    // Calculate Hue
    switch (max) {
      case r:
        h = ((g - b) / delta + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / delta + 2) / 6;
        break;
      case b:
        h = ((r - g) / delta + 4) / 6;
        break;
    }
  }

  const distanceToMin = Math.abs(l - minLuminance);
  const distanceToMax = Math.abs(maxLuminance - l);

  const foregroundLuminance =
      distanceToMin > distanceToMax ? minLuminance : maxLuminance;

  return convertHslToHex(Math.round(h * 360), Math.round(s * 100), Math.round(foregroundLuminance * 100));
}

/**
 * Converts HSL color values to a 6-digit Hex string.
 * @param h - Hue in degrees [0, 360]
 * @param s - Saturation percentage [0, 100]
 * @param l - Lightness percentage [0, 100]
 */
export function convertHslToHex(h: number, s: number, l: number): string {
  // Normalize hue to [0, 360) and clamp s/l to [0, 100]
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;

  const a = s * Math.min(l, 1 - l);

  const f = (n: number): string => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
    .toString(16)
    .padStart(2, '0');
  };

  return `#${f(0)}${f(8)}${f(4)}`;
}

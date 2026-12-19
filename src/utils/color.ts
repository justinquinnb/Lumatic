import type HSLColor from "@/types/HSLColor";

/**
 * Generates a random hex color code.
 */
export function getRandomColor(): HSLColor {
  return {
    hue: Math.random() * 360,
    saturation: Math.random() * 100,
    lightness: Math.random() * 100
  }
}

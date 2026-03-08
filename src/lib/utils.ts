import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Darken a hex colour by a given factor (0-1).
 * factor=0 returns the original colour, factor=1 returns black.
 */
export function darkenColour(hex: string, factor: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)

  const dr = Math.round(r * (1 - factor))
  const dg = Math.round(g * (1 - factor))
  const db = Math.round(b * (1 - factor))

  return `#${dr.toString(16).padStart(2, "0")}${dg.toString(16).padStart(2, "0")}${db.toString(16).padStart(2, "0")}`
}

/**
 * Calculate the relative luminance of a hex colour (WCAG 2.1 definition).
 * Returns a value between 0 (black) and 1 (white).
 */
export function relativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255

  const sR = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4)
  const sG = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4)
  const sB = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4)

  return 0.2126 * sR + 0.7152 * sG + 0.0722 * sB
}

/**
 * Choose white or dark text colour to ensure WCAG AA contrast (4.5:1)
 * against the given background hex colour.
 */
export function contrastTextColour(backgroundHex: string): string {
  const lum = relativeLuminance(backgroundHex)
  // Contrast ratio with white = (1.05) / (lum + 0.05)
  // Contrast ratio with black = (lum + 0.05) / 0.05
  const contrastWithWhite = 1.05 / (lum + 0.05)
  return contrastWithWhite >= 4.5 ? "#ffffff" : "#1a1a1a"
}

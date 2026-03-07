export function formatPenceToPounds(pence: number): string {
  return `\u00A3${(pence / 100).toFixed(2)}`;
}

export function parsePoundsToPence(pounds: number): number {
  return Math.round(pounds * 100);
}

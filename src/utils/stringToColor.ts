export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }

  // Map has to OKLCH values
  const l = 0.3 + (Math.abs(hash % 55)) / 100; // Lightness
  const c = 0.15; // Chroma
  const h = Math.abs(hash) % 360; // Hue angle

  return `oklch(${l} ${c} ${h})`;
}

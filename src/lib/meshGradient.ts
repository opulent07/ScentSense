/**
 * Mesh gradient builder — given a perfume's three mood colors, produce a
 * layered radial-gradient CSS background with soft, animated movement.
 */
export function meshGradientCss(colors: [string, string, string]): string {
  const [c1, c2, c3] = colors;
  return `
    radial-gradient(at 18% 22%, ${c1}cc 0px, transparent 55%),
    radial-gradient(at 82% 30%, ${c2}b3 0px, transparent 50%),
    radial-gradient(at 50% 85%, ${c3}a0 0px, transparent 55%),
    linear-gradient(135deg, ${c1} 0%, ${c2} 55%, ${c3} 100%)
  `;
}

/** A solid accent color for the active timeline stage, blended toward white for card use. */
export function stageAccent(color: string): string {
  return `${color}1a`;
}

import type { Accords, Perfume } from "@/types";

/** Derive three short descriptive words for a perfume from its top accords. */
export function vibeWords(p: Perfume): string[] {
  const entries = Object.entries(p.accords) as [keyof Accords, number][];
  const sorted = entries.sort((a, b) => b[1] - a[1]).slice(0, 3);
  return sorted.map(([k]) => k);
}

/** A human label for the dominant accord character. */
export function vibeLabel(p: Perfume): string {
  const words = vibeWords(p);
  return words.join(" · ");
}

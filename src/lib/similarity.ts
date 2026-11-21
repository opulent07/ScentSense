import type { Perfume, Accords, CategorizedMatches, SimilarityResult } from "@/types";
import { ACCORD_KEYS } from "@/data";

/**
 * Cosine similarity over the 7-dimensional accords vectors.
 * Each perfume has an `accords` object with 0–100 scores for
 * woody, sweet, fresh, floral, spicy, citrus, smoky.
 *
 * Cosine similarity = (A · B) / (||A|| * ||B||)
 *   A · B   = sum of a_k * b_k across all accord keys k
 *   ||A||   = sqrt(sum of a_k^2)  (Euclidean magnitude of vector A)
 * The result ranges from 0..1; multiply by 100 for a "% Scent Match".
 * Cosine ignores vector magnitude, so a loud scent and a quiet scent
 * with the same accord *shape* still score highly.
 */
export function accordVector(a: Accords): number[] {
  return ACCORD_KEYS.map((k) => a[k] ?? 0);
}

export function cosineSimilarity(a: number[], b: number[]): number {
  let dot = 0;
  let magA = 0;
  let magB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  if (denom === 0) return 0;
  return dot / denom;
}

export function similarityPercent(active: Perfume, other: Perfume): number {
  const sim = cosineSimilarity(accordVector(active.accords), accordVector(other.accords));
  return Math.round(sim * 100);
}

/**
 * Tier ordering for budget comparison: $ < $$ < $$$.
 */
const tierRank: Record<string, number> = { $: 1, $$: 2, $$$: 3 };

/**
 * Produce the three labeled match categories:
 *  - Closest Match: highest similarity overall (excluding self)
 *  - Budget Alternative: similarity >= 80 AND lower priceTier
 *  - Same Vibe, Different Twist: similarity between 75 and 88 (excluding the closest)
 *
 * Ties are broken by similarity then lower price tier (for budget).
 * Missing categories return null so the UI can show a graceful fallback.
 */
export function findSimilar(active: Perfume, all: Perfume[]): CategorizedMatches {
  const others = all.filter((p) => p.id !== active.id);
  const scored: SimilarityResult[] = others
    .map((p) => ({ perfume: p, matchPercent: similarityPercent(active, p) }))
    .sort((a, b) => b.matchPercent - a.matchPercent);

  // Closest match — highest overall. Tie-break: first after sort (stable).
  const closestMatch = scored[0] ?? null;

  // Budget alternative — >= 80% and strictly cheaper tier.
  const budget = scored
    .filter((r) => r.matchPercent >= 80)
    .find((r) => tierRank[r.perfume.priceTier] < tierRank[active.priceTier]);
  const budgetAlternative = budget ?? null;

  // Same Vibe, Different Twist — 75–88%, excluding the closest match.
  const sameVibe =
    scored.find(
      (r) =>
        r.matchPercent >= 75 &&
        r.matchPercent <= 88 &&
        r.perfume.id !== closestMatch?.perfume.id &&
        r.perfume.id !== budgetAlternative?.perfume.id
    ) ?? null;

  return { closestMatch, budgetAlternative, sameVibe };
}

/**
 * Full ranked list of all others by similarity (for the Scent Translator).
 */
export function rankAll(active: Perfume, all: Perfume[]): SimilarityResult[] {
  return all
    .filter((p) => p.id !== active.id)
    .map((p) => ({ perfume: p, matchPercent: similarityPercent(active, p) }))
    .sort((a, b) => b.matchPercent - a.matchPercent);
}

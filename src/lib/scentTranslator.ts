import type { Accords, Perfume, SimilarityResult } from "@/types";
import { ACCORD_KEYS } from "@/data";
import { cosineSimilarity, accordVector } from "./similarity";

/**
 * AI Scent Translator — a rule-based, fully local, explainable mapping from
 * free-text scent descriptions to accord vectors and matching perfumes.
 *
 * This is NOT a neural model. It maps keywords (e.g. "rain", "fire", "vanilla")
 * to accord contributions, builds an implied accords vector, then ranks the
 * catalogue by cosine similarity to that vector. Each result includes a
 * plain-English explanation of *why* it fits.
 *
 * To use a real LLM instead, supply an API key and replace `translate` with a
 * call to your model — the signature stays the same.
 */

interface KeywordRule {
  keywords: string[];
  accords: Partial<Accords>;
  note: string;
}

const RULES: KeywordRule[] = [
  { keywords: ["rain", "wet", "ocean", "sea", "aquatic", "water", "marine", "salt", "mist", "wave"], accords: { fresh: 90, citrus: 50 }, note: "rainy marine freshness" },
  { keywords: ["fire", "smoke", "smoky", "ash", "burn", "incense", "campfire", "ember"], accords: { smoky: 85, woody: 55, spicy: 30 }, note: "smoky embers and incense" },
  { keywords: ["forest", "wood", "woody", "cedar", "pine", "tree", "bark", "sandalwood", "dry wood"], accords: { woody: 90, smoky: 30 }, note: "dry forest woods" },
  { keywords: ["vanilla", "sweet", "candy", "caramel", "sugar", "gourmand", "dessert", "praline", "marshmallow", "cake"], accords: { sweet: 92, woody: 35 }, note: "warm vanilla sweetness" },
  { keywords: ["citrus", "lemon", "bergamot", "orange", "grapefruit", "lime", "mandarin", "bright", "zesty", "juicy"], accords: { citrus: 88, fresh: 70 }, note: "bright zesty citrus" },
  { keywords: ["floral", "flower", "jasmine", "rose", "blossom", "petal", "garden", "bouquet"], accords: { floral: 85, fresh: 45 }, note: "soft floral blossoms" },
  { keywords: ["spicy", "pepper", "saffron", "cinnamon", "nutmeg", "ginger", "warm spice", "cardamom"], accords: { spicy: 85, woody: 35 }, note: "warm aromatic spice" },
  { keywords: ["amber", "ambergris", "resin", "balsam", "warm", "cozy", "enveloping"], accords: { sweet: 55, woody: 50, smoky: 25 }, note: "warm amber resin" },
  { keywords: ["attar", "oud oil", "perfume oil", "mukhallat", "dehnal"], accords: { woody: 85, smoky: 65, spicy: 45, floral: 40, sweet: 40 }, note: "traditional concentrated attar oud" },
  { keywords: ["oud", "resinous", "temple", "incense wood"], accords: { woody: 80, smoky: 70, spicy: 30 }, note: "resinous smoky oud" },
  { keywords: ["tobacco", "cigar", "pipe", "leather", "lounge"], accords: { smoky: 60, sweet: 60, woody: 45, spicy: 40 }, note: "tobacco and leather warmth" },
  { keywords: ["fresh", "clean", "soapy", "linen", "airy", "breeze", "cool"], accords: { fresh: 80, citrus: 45 }, note: "clean fresh air" },
  { keywords: ["green", "grass", "leaf", "herb", "tea", "mint", "rosemary", "sage", "garden herb"], accords: { fresh: 70, floral: 35 }, note: "green herbs and leaves" },
  { keywords: ["coconut", "creamy", "whipped", "fluffy", "cloud", "soft"], accords: { sweet: 70, floral: 30 }, note: "creamy soft sweetness" },
  { keywords: ["night", "evening", "dark", "mysterious", "intimate", "sensual"], accords: { woody: 50, smoky: 45, spicy: 40 }, note: "dark sensual depth" },
  { keywords: ["summer", "hot", "sunny", "beach", "resort", "riviera"], accords: { citrus: 70, fresh: 75 }, note: "sunny summer freshness" },
  { keywords: ["winter", "cold", "cozy", "fireplace", "snow"], accords: { sweet: 60, woody: 55, smoky: 40 }, note: "cozy winter warmth" },
];

function buildAccordVector(text: string): { vector: number[]; matchedNotes: string[] } {
  const lower = text.toLowerCase();
  const accum: Record<string, number> = {};
  const notes: string[] = [];
  for (const rule of RULES) {
    if (rule.keywords.some((k) => lower.includes(k))) {
      for (const k of ACCORD_KEYS) {
        const v = rule.accords[k];
        if (v !== undefined) accum[k] = Math.min(100, (accum[k] ?? 0) + v);
      }
      notes.push(rule.note);
    }
  }
  // If nothing matched, seed with a neutral-fresh baseline so we always return something.
  if (notes.length === 0) {
    accum.fresh = 40;
    notes.push("a general fresh balance");
  }
  const vector = ACCORD_KEYS.map((k) => accum[k] ?? 0);
  return { vector, matchedNotes: notes };
}

export interface TranslationResult {
  query: string;
  matchedNotes: string[];
  results: (SimilarityResult & { explanation: string })[];
  sourceLabel: string;
}

/**
 * Translate a free-text scent description to ranked perfume matches with
 * plain-English explanations. Self-contained and rule-based by default.
 */
export function translate(text: string, perfumes: Perfume[]): TranslationResult {
  const { vector, matchedNotes } = buildAccordVector(text);
  const results = perfumes
    .map((p) => {
      const sim = cosineSimilarity(vector, accordVector(p.accords));
      const pct = Math.round(sim * 100);
      return { perfume: p, matchPercent: pct, explanation: explain(p, matchedNotes) };
    })
    .filter((r) => r.matchPercent > 0)
    .sort((a, b) => b.matchPercent - a.matchPercent)
    .slice(0, 4);

  return {
    query: text,
    matchedNotes,
    results,
    sourceLabel:
      "Rule-based local mapping (keyword → accords). Supply a model API key to upgrade to LLM translation.",
  };
}

function explain(p: Perfume, notes: string[]): string {
  const topAccords = (Object.entries(p.accords) as [keyof Accords, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([k]) => k);
  return `Because this scent leans ${topAccords.join(", ")}, it echoes ${notes.join(
    ", "
  )}. ${p.vibeSummary}`;
}

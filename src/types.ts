export type PriceTier = "$" | "$$" | "$$$";
export type Concentration = "EDT" | "EDP" | "Extrait" | "Attar";
export type ProductType = "bottle" | "attar";

export interface Accords {
  woody: number;
  sweet: number;
  fresh: number;
  floral: number;
  spicy: number;
  citrus: number;
  smoky: number;
}

export interface TimelineStage {
  notes: string[];
  description: string;
}

export interface Timeline {
  top: TimelineStage;
  heart: TimelineStage;
  base: TimelineStage;
}

export interface Wearability {
  sweetness: number;
  strength: number;
  bestWeather: string;
  occasion: string;
}

export interface Perfume {
  id: string;
  name: string;
  brand: string;
  priceTier: PriceTier;
  concentration: Concentration;
  vibeSummary: string;
  colors: [string, string, string];
  texture: string;
  accords: Accords;
  timeline: Timeline;
  wearability: Wearability;
  productType: ProductType;
  source: "live" | "fallback";
  inferredFields: string[];
  year?: number;
  perfumer?: string;
  purchaseUrl?: string;
}

export interface SimilarityResult {
  perfume: Perfume;
  matchPercent: number;
}

export interface CategorizedMatches {
  closestMatch: SimilarityResult | null;
  budgetAlternative: SimilarityResult | null;
  sameVibe: SimilarityResult | null;
}

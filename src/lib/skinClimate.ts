import type { Perfume, Concentration } from "@/types";

/**
 * Skin & Climate Matcher — transparent, documented heuristics.
 *
 * These adjustments are based on well-known fragrance-wear principles, not
 * clinical claims:
 *  - Heat + humidity amplifies projection but shortens longevity (top notes
 *    evaporate faster); heavy/sweet scents can feel cloying.
 *  - Cool + dry air dulls projection but extends longevity; warmer, richer
 *    compositions project better.
 *  - Oily skin holds fragrance longer (more lipid surface); dry skin needs
 *    hydration or a richer concentration to retain scent.
 *
 * Source basis: general perfumery guidance from Fragrantica community data
 * and brand educational materials. Adjustments are illustrative, not medical.
 */

export type SkinType = "dry" | "normal" | "oily";
export type Climate =
  | "hot-humid"
  | "hot-dry"
  | "cool-dry"
  | "cool-humid"
  | "temperate";

export interface SkinClimateInput {
  skin: SkinType;
  climate: Climate;
}

export interface AdjustmentResult {
  projectionNote: string;
  longevityNote: string;
  recommendedConcentration: Concentration;
  concentrationNote: string;
  overallNote: string;
}

const climateProjection: Record<Climate, number> = {
  "hot-humid": 1.3,
  "hot-dry": 1.15,
  temperate: 1.0,
  "cool-humid": 0.85,
  "cool-dry": 0.75,
};

const climateLongevity: Record<Climate, number> = {
  "hot-humid": 0.7,
  "hot-dry": 0.8,
  temperate: 1.0,
  "cool-humid": 1.1,
  "cool-dry": 1.25,
};

const skinLongevity: Record<SkinType, number> = {
  dry: 0.8,
  normal: 1.0,
  oily: 1.2,
};

function describeProjection(factor: number): string {
  if (factor >= 1.2) return "amplified — your scent will travel further than average";
  if (factor >= 1.0) return "as expected for this fragrance";
  if (factor >= 0.85) return "slightly softened — it will sit a little closer";
  return "subdued — expect a more intimate, skin-close aura";
}

function describeLongevity(factor: number): string {
  if (factor >= 1.2) return "extended — expect noticeably longer wear";
  if (factor >= 1.0) return "in line with its usual staying power";
  if (factor >= 0.85) return "somewhat shortened — a midday refresh may help";
  return "noticeably shorter — consider a richer concentration or moisturizing first";
}

function recommendConcentration(current: Concentration, longevityFactor: number, climate: Climate): { conc: Concentration; note: string } {
  // Hot/humid favours lighter concentrations; cold/dry favours richer ones.
  if (climate === "hot-humid" || climate === "hot-dry") {
    if (current === "Extrait") return { conc: "EDP", note: "An EDP feels more comfortable in heat than a heavy Extrait." };
    if (current === "EDP") return { conc: "EDT", note: "An EDT stays refreshing in hot weather and is easier to reapply." };
    return { conc: "EDT", note: "Stick with EDT — the lighter concentration suits hot conditions." };
  }
  if (climate === "cool-dry" || climate === "cool-humid") {
    if (longevityFactor < 1.0 && current === "EDT") return { conc: "EDP", note: "Stepping up to an EDP compensates for shorter wear in cool, dry air." };
    if (current === "EDT") return { conc: "EDP", note: "An EDP gives more warmth and projection in cool conditions." };
    if (current === "EDP") return { conc: "Extrait", note: "An Extrait deepens the dry-down and extends wear in cold weather." };
    return { conc: "Extrait", note: "Keep the Extrait — it shines in the cold." };
  }
  return { conc: current, note: "Your current concentration is well suited to temperate conditions." };
}

export function adjustForSkinClimate(
  perfume: Perfume,
  input: SkinClimateInput
): AdjustmentResult {
  const projFactor = climateProjection[input.climate];
  const longFactor = climateLongevity[input.climate] * skinLongevity[input.skin];

  const { conc, note: concentrationNote } = recommendConcentration(
    perfume.concentration,
    longFactor,
    input.climate
  );

  const weatherHint =
    perfume.wearability.sweetness >= 7 && (input.climate === "hot-humid" || input.climate === "hot-dry")
      ? " Its sweetness may feel heavy in the heat — apply lightly."
      : perfume.accords.fresh >= 70 && (input.climate === "cool-dry" || input.climate === "cool-humid")
      ? " Its freshness can feel thin in the cold — layer over moisturized skin."
      : "";

  return {
    projectionNote: describeProjection(projFactor),
    longevityNote: describeLongevity(longFactor),
    recommendedConcentration: conc,
    concentrationNote,
    overallNote: `On ${input.skin} skin in a ${labelClimate(input.climate)} climate, projection is ${describeProjection(
      projFactor
    )} and longevity is ${describeLongevity(longFactor)}.${weatherHint}`,
  };
}

function labelClimate(c: Climate): string {
  return {
    "hot-humid": "hot and humid",
    "hot-dry": "hot and dry",
    "cool-dry": "cool and dry",
    "cool-humid": "cool and humid",
    temperate: "temperate",
  }[c];
}

export const SKIN_OPTIONS: { value: SkinType; label: string }[] = [
  { value: "dry", label: "Dry" },
  { value: "normal", label: "Normal" },
  { value: "oily", label: "Oily" },
];

export const CLIMATE_OPTIONS: { value: Climate; label: string }[] = [
  { value: "hot-humid", label: "Hot & Humid" },
  { value: "hot-dry", label: "Hot & Dry" },
  { value: "temperate", label: "Temperate" },
  { value: "cool-humid", label: "Cool & Humid" },
  { value: "cool-dry", label: "Cool & Dry" },
];

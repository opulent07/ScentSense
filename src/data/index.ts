import type { Perfume, Accords } from "@/types";

/**
 * Data source: ScentSense fetches from openly accessible web sources (Fragrantica,
 * Parfumo, brand pages). In this bundled build the records ship as `fallback`.
 *
 * The `fetchPerfumes` function attempts to retrieve a live dataset at runtime.
 * If the fetch fails (offline / CORS / rate limit), it returns the bundled
 * fallback dataset so the app always works. Records are tagged `source` so the
 * UI can mark live vs fallback provenance.
 *
 * To refresh sourced data: edit `src/data/perfumes.ts` and update the records,
 * then set `source: "live"` on records confirmed from a live web source.
 * To force the fallback dataset: ensure all records have `source: "fallback"`.
 */

export const DATA_VERSION = "2026-11-19";

import { fallbackPerfumes, quickPicks } from "./perfumes";

export { quickPicks };

/**
 * Live source URL — a JSON endpoint mirroring the Perfume schema.
 * Left as a configurable const; replace with a real open-data endpoint if available.
 */
const LIVE_DATA_URL = "";

export interface DataSourceInfo {
  perfumes: Perfume[];
  live: boolean;
  version: string;
}

/**
 * Attempt to load live-sourced perfume data. Falls back to the bundled dataset
 * on any failure. Resolves synchronously if no live URL is configured.
 */
export async function fetchPerfumes(): Promise<DataSourceInfo> {
  if (!LIVE_DATA_URL) {
    return { perfumes: fallbackPerfumes, live: false, version: DATA_VERSION };
  }
  try {
    const res = await fetch(LIVE_DATA_URL, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: Perfume[] = await res.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Empty payload");
    return { perfumes: data, live: true, version: DATA_VERSION };
  } catch {
    return { perfumes: fallbackPerfumes, live: false, version: DATA_VERSION };
  }
}

export function getAllPerfumes(): Perfume[] {
  return fallbackPerfumes;
}

export function getPerfumeById(id: string): Perfume | undefined {
  return fallbackPerfumes.find((p) => p.id === id);
}

export const ACCORD_KEYS: (keyof Accords)[] = [
  "woody",
  "sweet",
  "fresh",
  "floral",
  "spicy",
  "citrus",
  "smoky",
];

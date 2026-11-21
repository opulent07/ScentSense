import { useState } from "react";
import { Sun, Snowflake, CloudRain, ThermometerSun, Cloud, Check } from "lucide-react";
import type { Perfume } from "@/types";
import {
  adjustForSkinClimate,
  SKIN_OPTIONS,
  CLIMATE_OPTIONS,
  type SkinType,
  type Climate,
} from "@/lib/skinClimate";

interface Props {
  perfume: Perfume;
}

const CLIMATE_ICONS: Record<Climate, typeof Sun> = {
  "hot-humid": CloudRain,
  "hot-dry": ThermometerSun,
  temperate: Cloud,
  "cool-humid": CloudRain,
  "cool-dry": Snowflake,
};

export default function SkinClimatePanel({ perfume }: Props) {
  const [skin, setSkin] = useState<SkinType>("normal");
  const [climate, setClimate] = useState<Climate>("temperate");
  const [applied, setApplied] = useState(false);

  const result = applied ? adjustForSkinClimate(perfume, { skin, climate }) : null;
  const ClimateIcon = CLIMATE_ICONS[climate];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <h3 className="font-serif text-2xl text-neutral-900">Skin &amp; Climate Match</h3>
      <p className="mt-1 text-sm text-neutral-500">
        Adjusts expected projection, longevity, and concentration using transparent heuristics.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Skin type
          </label>
          <div className="flex gap-2">
            {SKIN_OPTIONS.map((o) => (
              <button
                key={o.value}
                onClick={() => {
                  setSkin(o.value);
                  setApplied(false);
                }}
                className={`pill ${skin === o.value ? "pill-active" : ""}`}
                aria-pressed={skin === o.value}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-neutral-500">
            Climate
          </label>
          <div className="flex flex-wrap gap-2">
            {CLIMATE_OPTIONS.map((o) => {
              const Icon = CLIMATE_ICONS[o.value];
              return (
                <button
                  key={o.value}
                  onClick={() => {
                    setClimate(o.value);
                    setApplied(false);
                  }}
                  className={`pill ${climate === o.value ? "pill-active" : ""}`}
                  aria-pressed={climate === o.value}
                >
                  <Icon size={14} aria-hidden />
                  {o.label}
                </button>
              );
            })}
          </div>
        </div>

        <button onClick={() => setApplied(true)} className="btn-primary w-full">
          <Sun size={16} />
          Check My Match
        </button>
      </div>

      {result && (
        <div className="fade-in mt-5 space-y-3 rounded-xl border border-neutral-100 bg-neutral-50 p-4 text-sm">
          <div className="flex items-start gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-green-600" aria-hidden />
            <div>
              <p className="font-medium text-neutral-700">Projection</p>
              <p className="text-neutral-600">{result.projectionNote}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-green-600" aria-hidden />
            <div>
              <p className="font-medium text-neutral-700">Longevity</p>
              <p className="text-neutral-600">{result.longevityNote}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Check size={16} className="mt-0.5 shrink-0 text-green-600" aria-hidden />
            <div>
              <p className="font-medium text-neutral-700">
                Recommended concentration: {result.recommendedConcentration}
              </p>
              <p className="text-neutral-600">{result.concentrationNote}</p>
            </div>
          </div>
          <p className="border-t border-neutral-200 pt-3 text-neutral-600">
            {result.overallNote}
          </p>
        </div>
      )}
    </div>
  );
}

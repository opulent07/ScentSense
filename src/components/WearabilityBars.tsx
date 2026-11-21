import { Droplets, Flame, Wind, Zap } from "lucide-react";
import type { Perfume } from "@/types";
import { useEffect, useState } from "react";

interface Props {
  perfume: Perfume;
}

/**
 * Wearability bars — Sweetness, Freshness, Warmth, Strength.
 * Warmth is derived from woody + smoky + sweet accords (transparent heuristic).
 */
export default function WearabilityBars({ perfume }: Props) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, [perfume.id]);

  const warmth = Math.min(
    10,
    Math.round((perfume.accords.woody + perfume.accords.smoky + perfume.accords.sweet) / 22)
  );
  const freshness = Math.min(10, Math.round(perfume.accords.fresh / 10));
  const strength = perfume.wearability.strength;

  const bars = [
    { label: "Sweetness", value: perfume.wearability.sweetness, icon: Droplets, color: "#C77B5C" },
    { label: "Freshness", value: freshness, icon: Wind, color: "#7BA7D9" },
    { label: "Warmth", value: warmth, icon: Flame, color: "#B87333" },
    { label: "Strength", value: strength, icon: Zap, color: "#2C2C2C" },
  ];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <h3 className="font-serif text-2xl text-neutral-900">Wearability</h3>

      <div className="mt-5 space-y-4">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-neutral-700">
                <b.icon size={15} style={{ color: b.color }} aria-hidden />
                {b.label}
              </span>
              <span className="tabular-nums text-neutral-400">{b.value}/10</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-neutral-100">
              <div
                className="bar-fill h-full rounded-full"
                style={{
                  width: mounted ? `${b.value * 10}%` : "0%",
                  backgroundColor: b.color,
                }}
                role="meter"
                aria-valuenow={b.value}
                aria-valuemin={0}
                aria-valuemax={10}
                aria-label={b.label}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs text-neutral-600">
          Best in {perfume.wearability.bestWeather}
        </span>
        <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs text-neutral-600">
          {perfume.wearability.occasion}
        </span>
      </div>
    </div>
  );
}

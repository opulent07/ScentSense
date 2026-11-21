import { useEffect, useState } from "react";
import type { Perfume, TimelineStage } from "@/types";

interface Props {
  perfume: Perfume;
}

const STAGES: { key: "top" | "heart" | "base"; label: string; time: string }[] = [
  { key: "top", label: "First Spray", time: "0–15 min" },
  { key: "heart", label: "The Heart", time: "1–3 hrs" },
  { key: "base", label: "The Dry-Down", time: "6+ hrs" },
];

const STAGE_COLORS: Record<"top" | "heart" | "base", string> = {
  top: "#7BA7D9",
  heart: "#C77B5C",
  base: "#2C2C2C",
};

export default function TimelineSlider({ perfume }: Props) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [tick, setTick] = useState(0);
  const currentKey = STAGES[stage].key;
  const current: TimelineStage = perfume.timeline[currentKey];
  const accent = STAGE_COLORS[currentKey];

  // animate content on stage change
  useEffect(() => setTick((t) => t + 1), [stage]);

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <h3 className="font-serif text-2xl text-neutral-900">Scent Timeline</h3>
      <p className="mt-1 text-sm text-neutral-500">
        Drag or click to explore how the fragrance evolves over time.
      </p>

      {/* Slider */}
      <div className="mt-6">
        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={stage}
          onChange={(e) => setStage(Number(e.target.value) as 0 | 1 | 2)}
          className="timeline-range"
          aria-label="Fragrance timeline stage"
          aria-valuetext={`${STAGES[stage].label}, ${STAGES[stage].time}`}
        />
        <div className="mt-3 flex justify-between text-xs text-neutral-500">
          {STAGES.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setStage(i as 0 | 1 | 2)}
              className={`flex flex-col items-start transition-colors ${
                i === stage ? "text-neutral-900" : "text-neutral-400"
              }`}
              aria-pressed={i === stage}
            >
              <span className="font-medium">{s.label}</span>
              <span>{s.time}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stage content */}
      <div
        key={tick}
        className="fade-up mt-6 rounded-xl border p-5"
        style={{ borderColor: `${accent}40`, backgroundColor: `${accent}0d` }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: accent }}
            aria-hidden
          />
          <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
            {STAGES[stage].label} · {STAGES[stage].time}
          </span>
        </div>
        <p className="mt-3 leading-relaxed text-neutral-800">{current.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {current.notes.map((n) => (
            <span
              key={n}
              className="rounded-full border px-3 py-1 text-xs text-neutral-700"
              style={{ borderColor: `${accent}30`, backgroundColor: "#fff" }}
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

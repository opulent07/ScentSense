import { Link } from "react-router-dom";
import { Sparkles, Tag, Droplet } from "lucide-react";
import type { Perfume } from "@/types";
import { vibeWords } from "@/lib/vibeWords";
import PerfumeBottle from "./PerfumeBottle";

interface Props {
  perfume: Perfume;
  matchPercent?: number;
  category?: string;
}

export default function PerfumeCard({ perfume, matchPercent, category }: Props) {
  return (
    <Link
      to={`/perfume/${perfume.id}`}
      className="card group block overflow-hidden"
      aria-label={`${perfume.name} by ${perfume.brand}`}
    >
      <div
        className="relative h-32 w-full overflow-hidden"
        aria-hidden
      >
        <PerfumeBottle perfume={perfume} className="h-full w-full" shape={perfume.productType === "attar" ? "attar" : "bottle"} />
        {matchPercent !== undefined && (
          <span className="glass absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-neutral-900">
            {matchPercent}% Match
          </span>
        )}
        {category && (
          <span className="glass-dark absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-white">
            {category}
          </span>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-xl text-neutral-900">{perfume.name}</h3>
            <p className="truncate text-sm text-neutral-500">{perfume.brand}</p>
          </div>
          <span className="flex shrink-0 items-center gap-1 text-xs text-neutral-400">
            <Tag size={13} />
            {perfume.priceTier}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600">
          {perfume.vibeSummary}
        </p>

        <div className="mt-4 flex items-center gap-1.5">
          {vibeWords(perfume).map((w) => (
            <span
              key={w}
              className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs capitalize text-neutral-600"
            >
              {w}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-3 text-xs text-neutral-400">
          <span className="flex items-center gap-1">
            {perfume.productType === "attar" && <Droplet size={12} />}
            {perfume.concentration}
          </span>
          <span className="h-1 w-1 rounded-full bg-neutral-300" />
          <span>{perfume.wearability.occasion}</span>
          <span className="ml-auto flex items-center gap-1 text-neutral-600 transition-colors group-hover:text-neutral-900">
            <Sparkles size={13} />
            Decode
          </span>
        </div>
      </div>
    </Link>
  );
}

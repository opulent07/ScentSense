import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Database, Info, Droplet, FlaskConical } from "lucide-react";
import QuickPicks from "@/components/QuickPicks";
import PerfumeCard from "@/components/PerfumeCard";
import ScentTranslatorPanel from "@/components/ScentTranslatorPanel";
import { getAllPerfumes } from "@/data";
import { vibeWords } from "@/lib/vibeWords";
import type { ProductType } from "@/types";

export default function SearchPage() {
  const perfumes = getAllPerfumes();
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").toLowerCase();
  const profile = searchParams.get("profile") ?? "";
  const [typeFilter, setTypeFilter] = useState<ProductType | "all">("all");

  const results = useMemo(() => {
    let list = perfumes;
    if (typeFilter !== "all") list = list.filter((p) => p.productType === typeFilter);
    if (!q) return list;
    return list.filter((p) => {
      const matches = p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.vibeSummary.toLowerCase().includes(q);
      const noteMatch =
        [...p.timeline.top.notes, ...p.timeline.heart.notes, ...p.timeline.base.notes].some((n) =>
          n.toLowerCase().includes(q)
        );
      const accordMatch = vibeWords(p).some((w) => w.includes(q));
      return matches || noteMatch || accordMatch;
    });
  }, [q, perfumes]);

  const liveCount = perfumes.filter((p) => p.source === "live").length;
  const isLive = liveCount > 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
      {/* Hero */}
      <section className="text-center">
        <h1 className="font-serif text-4xl text-neutral-900 sm:text-6xl">
          Discover scents you can&apos;t smell.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-neutral-500">
          Search any fragrance, decode its mood, texture and timeline,
          and find perfumes that smell similar — without ever opening a tester.
        </p>
      </section>

      {/* Quick picks */}
      <div className="mt-8">
        <QuickPicks />
      </div>

      {/* Data provenance banner */}
      <div className="mx-auto mt-6 flex max-w-2xl items-center justify-center gap-2 text-xs text-neutral-400">
        <Database size={13} />
        <span>
          {isLive ? `${liveCount} live-sourced records` : "Using bundled fallback dataset"} ·{" "}
          {perfumes.length} fragrances &amp; attar oils total · updated Nov 2026
        </span>
      </div>

      {/* Scent Translator */}
      <div className="mx-auto mt-10 max-w-3xl">
        <ScentTranslatorPanel perfumes={perfumes} />
      </div>

      {/* Results */}
      <section className="mt-14">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl text-neutral-900">
            {q ? `Results for “${searchParams.get("q")}”` : "All Fragrances"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <button
                onClick={() => setTypeFilter("all")}
                className={`pill text-xs ${typeFilter === "all" ? "pill-active" : ""}`}
                aria-pressed={typeFilter === "all"}
              >
                All
              </button>
              <button
                onClick={() => setTypeFilter("bottle")}
                className={`pill text-xs ${typeFilter === "bottle" ? "pill-active" : ""}`}
                aria-pressed={typeFilter === "bottle"}
              >
                <FlaskConical size={13} />
                Sprays
              </button>
              <button
                onClick={() => setTypeFilter("attar")}
                className={`pill text-xs ${typeFilter === "attar" ? "pill-active" : ""}`}
                aria-pressed={typeFilter === "attar"}
              >
                <Droplet size={13} />
                Attar Oils
              </button>
            </div>
            <span className="text-sm text-neutral-400">{results.length} found</span>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--line)] p-12 text-center">
            <Info className="mx-auto text-neutral-300" size={32} />
            <p className="mt-4 text-neutral-500">
              No perfumes matched that search. Try a vibe word like “rain”, “vanilla”, “smoky”, or “attar”.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <PerfumeCard key={p.id} perfume={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Tag, Beaker, Layers, Clock, List, Droplet } from "lucide-react";
import { getPerfumeById } from "@/data";
import PerfumeBottle from "@/components/PerfumeBottle";
import TimelineSlider from "@/components/TimelineSlider";
import WearabilityBars from "@/components/WearabilityBars";
import SkinClimatePanel from "@/components/SkinClimatePanel";
import PurchaseLinks from "@/components/PurchaseLinks";

export default function DecoderPage() {
  const { id } = useParams<{ id: string }>();
  const perfume = id ? getPerfumeById(id) : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!perfume) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <p className="font-serif text-3xl text-neutral-900">Fragrance not found</p>
        <Link to="/" className="mt-4 inline-block text-neutral-500 underline">
          Back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Mood header */}
      <section className="relative h-72 w-full overflow-hidden sm:h-96">
        <PerfumeBottle perfume={perfume} className="h-full w-full" shape={perfume.productType === "attar" ? "attar" : "bottle"} />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-6">
            <Link
              to="/"
              className="glass mb-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-neutral-800"
            >
              <ArrowLeft size={14} />
              Back
            </Link>
            <div className="glass rounded-2xl p-6 sm:p-8">
              <p className="text-sm uppercase tracking-wide text-neutral-500">
                {perfume.brand}
              </p>
              <h1 className="mt-1 font-serif text-3xl text-neutral-900 sm:text-5xl">
                {perfume.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-neutral-600">
                <span className="flex items-center gap-1">
                  <Tag size={14} /> {perfume.priceTier}
                </span>
                <span className="flex items-center gap-1">
                  <Beaker size={14} /> {perfume.concentration}
                </span>
                {perfume.productType === "attar" && (
                  <span className="flex items-center gap-1">
                    <Droplet size={14} /> Attar Oil
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Layers size={14} /> {perfume.texture}
                </span>
                {perfume.year && (
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {perfume.year}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        {/* Vibe summary */}
        <section className="mb-8 rounded-2xl border border-[var(--line)] bg-white p-6 sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            Real-World Smell Translation
          </h2>
          <p className="mt-3 font-serif text-2xl leading-snug text-neutral-900 sm:text-3xl">
            “{perfume.vibeSummary}”
          </p>
          {perfume.inferredFields.length > 0 && (
            <p className="mt-3 text-xs italic text-neutral-400">
              Some fields were inferred from note pyramids and community reviews:{" "}
              {perfume.inferredFields.join(", ")}.
            </p>
          )}
        </section>

        <div className="grid gap-6 lg:grid-cols-2">
          <TimelineSlider perfume={perfume} />
          <WearabilityBars perfume={perfume} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <SkinClimatePanel perfume={perfume} />
          <PurchaseLinks perfume={perfume} />
        </div>
      </div>
    </div>
  );
}

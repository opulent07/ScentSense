import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Wallet, Shuffle, Info } from "lucide-react";
import { getPerfumeById, getAllPerfumes } from "@/data";
import { findSimilar } from "@/lib/similarity";
import PerfumeCard from "@/components/PerfumeCard";
import PerfumeBottle from "@/components/PerfumeBottle";

export default function SimilarPage() {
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

  const matches = findSimilar(perfume, getAllPerfumes());

  const sections: {
    title: string;
    icon: typeof Sparkles;
    result: typeof matches.closestMatch;
    empty: string;
  }[] = [
    {
      title: "Closest Match",
      icon: Sparkles,
      result: matches.closestMatch,
      empty: "No close match found.",
    },
    {
      title: "Budget Alternative",
      icon: Wallet,
      result: matches.budgetAlternative,
      empty: "No budget alternative qualifies at 80%+ similarity. Try a lower-tier starting fragrance.",
    },
    {
      title: "Same Vibe, Different Twist",
      icon: Shuffle,
      result: matches.sameVibe,
      empty: "No fragrance landed in the 75–88% sweet spot.",
    },
  ];

  return (
    <div className="fade-in">
      {/* Header strip */}
      <section className="relative h-48 w-full overflow-hidden">
        <PerfumeBottle perfume={perfume} className="h-full w-full" shape={perfume.productType === "attar" ? "attar" : "bottle"} />
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-6 sm:px-6">
            <Link
              to={`/perfume/${perfume.id}`}
              className="glass mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-neutral-800"
            >
              <ArrowLeft size={14} />
              Back to {perfume.name}
            </Link>
            <div className="glass rounded-2xl px-6 py-4">
              <p className="text-sm text-neutral-500">Similar to</p>
              <h1 className="font-serif text-2xl text-neutral-900 sm:text-3xl">
                {perfume.name}
              </h1>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6">
        <p className="mb-8 max-w-2xl text-neutral-500">
          Matches are ranked by cosine similarity over each fragrance&apos;s accord vector
          (woody, sweet, fresh, floral, spicy, citrus, smoky). The % badge shows how closely
          the scent profile overlaps.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => (
            <div key={s.title}>
              <div className="mb-3 flex items-center gap-2">
                <s.icon size={18} className="text-neutral-700" />
                <h2 className="font-serif text-xl text-neutral-900">{s.title}</h2>
              </div>
              {s.result ? (
                <PerfumeCard
                  perfume={s.result.perfume}
                  matchPercent={s.result.matchPercent}
                  category={s.title}
                />
              ) : (
                <div className="flex min-h-[200px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--line)] p-6 text-center">
                  <Info size={20} className="text-neutral-300" />
                  <p className="mt-3 text-sm text-neutral-400">{s.empty}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

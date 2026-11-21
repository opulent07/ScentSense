import { useState } from "react";
import { Wand2, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Perfume } from "@/types";
import { translate } from "@/lib/scentTranslator";

interface Props {
  perfumes: Perfume[];
}

export default function ScentTranslatorPanel({ perfumes }: Props) {
  const [text, setText] = useState("");
  const [results, setResults] = useState<ReturnType<typeof translate> | null>(null);
  const navigate = useNavigate();

  function run() {
    if (!text.trim()) return;
    setResults(translate(text, perfumes));
  }

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <h3 className="flex items-center gap-2 font-serif text-2xl text-neutral-900">
        <Wand2 size={20} className="text-neutral-700" />
        AI Scent Translator
      </h3>
      <p className="mt-1 text-sm text-neutral-500">
        Describe a scent in your own words — we&apos;ll match it to real perfumes and explain why.
      </p>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          className="input"
          placeholder="e.g. “something like a rainy forest after a fire”"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && run()}
          aria-label="Describe a scent"
        />
        <button onClick={run} className="btn-primary shrink-0" aria-label="Translate scent">
          <Search size={16} />
        </button>
      </div>

      {results && (
        <div className="fade-in mt-5">
          <p className="text-xs text-neutral-400">
            Mapped to: {results.matchedNotes.join(", ")}
          </p>
          <ul className="mt-3 space-y-3">
            {results.results.map((r) => (
              <li
                key={r.perfume.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-neutral-100 p-4"
              >
                <div className="min-w-0">
                  <button
                    onClick={() => navigate(`/perfume/${r.perfume.id}`)}
                    className="font-medium text-neutral-900 hover:underline"
                  >
                    {r.perfume.name}
                  </button>
                  <span className="ml-2 text-xs text-neutral-400">{r.perfume.brand}</span>
                  <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {r.explanation}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-semibold text-white">
                  {r.matchPercent}%
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] italic text-neutral-400">{results.sourceLabel}</p>
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import type { Perfume } from "@/types";
import { vibeWords } from "@/lib/vibeWords";

interface Props {
  perfumes: Perfume[];
}

export default function SearchBar({ perfumes }: Props) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const results = query.trim()
    ? perfumes
        .filter((p) => {
          const q = query.toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.vibeSummary.toLowerCase().includes(q) ||
            Object.values(p.accords).some((v) => v > 50 && q.includes(getAccordWord(p, v, q))) ||
            p.timeline.top.notes.some((n) => n.toLowerCase().includes(q)) ||
            p.timeline.heart.notes.some((n) => n.toLowerCase().includes(q)) ||
            p.timeline.base.notes.some((n) => n.toLowerCase().includes(q))
          );
        })
        .slice(0, 6)
    : [];

  function getAccordWord(p: Perfume, v: number, q: string): string {
    // simple: if query matches an accord name
    const accords = p.accords;
    const entries = Object.entries(accords) as [string, number][];
    const hit = entries.find(([k]) => k.includes(q));
    return hit && hit[1] > 50 ? hit[0] : "";
  }

  function submit(q: string) {
    setOpen(false);
    navigate(`/?q=${encodeURIComponent(q)}`);
  }

  function selectPerfume(p: Perfume) {
    setOpen(false);
    navigate(`/perfume/${p.id}`);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) selectPerfume(results[activeIndex]);
      else submit(query);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <div ref={wrapRef} className="relative w-full">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400"
          size={18}
          aria-hidden
        />
        <input
          type="text"
          className="input pl-12 pr-12 text-base"
          placeholder="Search by name, brand, or vibe — try “rain”, “vanilla”, “smoky”…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          aria-label="Search perfumes"
          aria-expanded={open}
          aria-autocomplete="list"
          role="combobox"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              submit("");
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <ul
          className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border bg-white shadow-xl"
          role="listbox"
        >
          {results.map((p, i) => (
            <li key={p.id}>
              <button
                onClick={() => selectPerfume(p)}
                onMouseEnter={() => setActiveIndex(i)}
                className={`flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors ${
                  i === activeIndex ? "bg-neutral-50" : "bg-white"
                }`}
                role="option"
                aria-selected={i === activeIndex}
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-neutral-900">{p.name}</p>
                  <p className="truncate text-sm text-neutral-500">{p.brand}</p>
                </div>
                <span className="hidden shrink-0 items-center gap-1 text-xs text-neutral-400 sm:flex">
                  {vibeWords(p).map((w) => (
                    <span key={w} className="rounded-full bg-neutral-100 px-2 py-0.5">
                      {w}
                    </span>
                  ))}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

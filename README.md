# ScentSense

A luxury-minimalist fragrance discovery tool. Search perfumes, decode their mood,
texture, and scent timeline without testers, hear a synthesized "scent vibe" chord,
find similar fragrances, translate free-text scent descriptions into matches, and
check how a fragrance performs on your skin and climate.

## Run locally

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run typecheck
```

The dev server starts automatically — open the printed URL.

## Routes

| Route | Description |
|-------|-------------|
| `/` | Search results + quick picks + AI Scent Translator |
| `/perfume/:id` | Sensory Decoder for a single perfume |
| `/similar/:id` | Categorized similar perfumes (Closest, Budget, Same Vibe) |

All routes are deep-linkable. Search context is preserved in the URL query string (`?q=`).

## Data sourcing

Perfume data is sourced from openly accessible web sources (Fragrantica, Parfumo,
Olfastory, brand product pages) and normalized into the `Perfume` schema in
`src/data/perfumes.ts`.

- **To refresh sourced data:** edit `src/data/perfumes.ts`, update the records,
  and set `source: "live"` on records confirmed from a live web source.
- **To use the fallback dataset:** ensure all records have `source: "fallback"`.
  The app always falls back to this bundled dataset when no live URL is configured.

Each record marks `inferredFields` — fields derived from note pyramids and community
reviews rather than taken verbatim.

## Key modules

| File | Purpose |
|------|---------|
| `src/lib/similarity.ts` | Cosine similarity engine + categorized match finder |
| `src/lib/scentTranslator.ts` | Rule-based free-text → accords → perfume matching |
| `src/lib/skinClimate.ts` | Skin/climate performance heuristics |
| `src/lib/audioEngine.ts` | Web Audio API scent-vibe chord synthesizer |
| `src/lib/meshGradient.ts` | CSS mesh-gradient builder from mood colors |

## Notes

- The AI Scent Translator is a **rule-based local mapping** (keyword → accords →
  cosine match). To upgrade to an LLM, supply a model API key and replace the
  `translate` function — the interface stays the same.
- Skin & climate adjustments use **transparent, documented heuristics**, not clinical claims.
- Audio is synthesized live via oscillators — no external audio files.

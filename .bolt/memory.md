# Project memory

## Product intent & audience

- Fragrance discovery and catalog app featuring spray fragrances and attar oils.
- Catalog of 65 entries: originally 32 (24 sprays, 8 attars), expanded by 33 with emphasis on Middle Eastern fragrances, attar oils, and hidden gems.
- Categories now include: classic spray fragrances, attar oils, Middle Eastern (sprays + attars), and hidden gems (budget-friendly under-the-radar finds).
- Helps users explore scents via note pyramids, accords, timelines, and plain-language "smell translations."
- AI Scent Translator maps keywords (e.g. "attar", "oud oil", "mukhallat") to matching fragrance styles.

## Brand personality & voice

- Beautiful, production-worthy, non-cookie-cutter aesthetic per global instructions in `.bolt/prompt`.
- Evocative and sensory language; fragrances described with mood and feeling, not just note lists.
- Hidden gems framed as discoveries with surprising quality at low cost.

## Visual design & UX direction

- Custom SVG bottle illustrations per fragrance, colored from each scent's mood palette: classic spray flask for sprays, roller-bottle shape for attar oils.
- Subtle animations on bottle illustrations.
- Cards and detail pages share consistent visual treatment; attar products show a droplet icon + "Attar Oil" badge.
- Search page filter buttons: All / Sprays / Attar Oils.
- Quick-pick pills include: Attar Oils, Middle Eastern, Hidden Gems.
- Vibe categories include "Leather & Dark" among others.
- Lucide React icons used throughout per `.bolt/prompt`.

## Decisions, constraints & rationale

- Catalog expanded from 32 to 65 entries to broaden discovery breadth and add Middle Eastern + hidden gem collections.
- Middle Eastern fragrances treated as a first-class filterable category with dedicated quick-pick pills.
- Hidden gems defined as budget-friendly, under-the-radar fragrances with surprising quality; given their own quick-pick filter.
- Every entry includes full note pyramids, accords, timeline, plain-language smell description, and purchase link.
- SVG illustrations are the permanent reliable visual solution after external image fetch failed.
- No UI theme or icon packages beyond lucide-react per `.bolt/prompt`.
- Build and typecheck verified as passing after each expansion.

## Open questions & assumptions

- Whether external fragrance images should be reattempted later or SVG visuals are the long-term visual strategy.
- Whether the scent translator's keyword routing needs expansion for additional attar/spray/Middle Eastern terminology.
- Whether further catalog expansion is expected or 65 entries is a stable target.
- No explicit user-facing language or internationalization direction stated yet.
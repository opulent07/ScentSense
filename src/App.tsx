import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import SearchPage from "@/pages/SearchPage";
import DecoderPage from "@/pages/DecoderPage";
import SimilarPage from "@/pages/SimilarPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[var(--bg)]">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<SearchPage />} />
            <Route path="/perfume/:id" element={<DecoderPage />} />
            <Route path="/similar/:id" element={<SimilarPage />} />
          </Routes>
        </main>
        <footer className="border-t border-[var(--line)] py-8 text-center text-xs text-neutral-400">
          ScentSense — fragrance discovery tool. Scent profiles derived from open web sources
          (Fragrantica, Parfumo, brand pages) and a bundled fallback dataset. Similarity is
          cosine-based on accord vectors. Purchase links redirect to authorized retailers.
        </footer>
      </div>
    </BrowserRouter>
  );
}

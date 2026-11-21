import { Link, useNavigate } from "react-router-dom";
import { List } from "lucide-react";
import SearchBar from "./SearchBar";
import { getAllPerfumes } from "@/data";

export default function Header() {
  const navigate = useNavigate();
  const perfumes = getAllPerfumes();
  const activeId = window.location.pathname.startsWith("/perfume/")
    ? window.location.pathname.split("/perfume/")[1]?.split("/")[0]
    : null;

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--line)] bg-[var(--bg)]/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-baseline" aria-label="ScentSense home">
            <span
              className="text-2xl tracking-wide text-neutral-900 sm:text-3xl"
              style={{ fontFamily: "Marcellus, serif", fontWeight: 400 }}
            >
              ScentSense
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-sm">
            <button
              onClick={() => navigate("/")}
              className="rounded-full px-3 py-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
            >
              Discover
            </button>
            {activeId && (
              <Link
                to={`/similar/${activeId}`}
                className="flex items-center gap-1 rounded-full px-3 py-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                <List size={14} />
                Similar
              </Link>
            )}
          </nav>
        </div>
        <SearchBar perfumes={perfumes} />
      </div>
    </header>
  );
}

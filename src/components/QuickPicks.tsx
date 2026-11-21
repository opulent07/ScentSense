import { useNavigate, useSearchParams } from "react-router-dom";
import { quickPicks } from "@/data";

export default function QuickPicks() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const active = searchParams.get("profile") ?? "";

  function pick(label: string, keywords: string[]) {
    navigate(`/?q=${encodeURIComponent(keywords[0])}&profile=${encodeURIComponent(label)}`);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Quick scent profile picks">
      {quickPicks.map((qp) => (
        <button
          key={qp.label}
          onClick={() => pick(qp.label, qp.keywords)}
          className={`pill ${active === qp.label ? "pill-active" : ""}`}
          aria-pressed={active === qp.label}
        >
          {qp.label}
        </button>
      ))}
    </div>
  );
}

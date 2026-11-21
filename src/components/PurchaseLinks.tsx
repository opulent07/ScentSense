import { Link } from "react-router-dom";
import { ExternalLink, ShoppingBag, List } from "lucide-react";
import type { Perfume } from "@/types";

interface Props {
  perfume: Perfume;
}

/**
 * Purchase Links section — surfaces the retailer link for the fragrance.
 * Opens in a new tab with rel="noopener noreferrer" for safety.
 */
export default function PurchaseLinks({ perfume }: Props) {
  return (
    <div className="rounded-2xl border border-[var(--line)] bg-white p-6">
      <h3 className="flex items-center gap-2 font-serif text-2xl text-neutral-900">
        <ShoppingBag size={20} className="text-neutral-700" />
        Buy This Fragrance
      </h3>
      <p className="mt-1 text-sm text-neutral-500">
        Purchase {perfume.name} directly from {perfume.brand} or an authorized retailer.
      </p>

      <div className="mt-5 space-y-3">
        {perfume.purchaseUrl ? (
          <a
            href={perfume.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
          >
            <ShoppingBag size={16} />
            Shop {perfume.brand}
            <ExternalLink size={14} className="opacity-70" />
          </a>
        ) : (
          <p className="rounded-xl bg-neutral-50 p-4 text-sm text-neutral-400">
            Purchase link coming soon for this fragrance.
          </p>
        )}
      </div>

      <div className="mt-6">
        <Link
          to={`/similar/${perfume.id}`}
          className="flex items-center justify-center gap-2 rounded-full border border-[var(--line)] px-5 py-2.5 text-sm font-medium text-neutral-700 transition-all hover:border-neutral-400 hover:bg-neutral-50"
        >
          <List size={16} />
          Find Similar Perfumes
        </Link>
      </div>
    </div>
  );
}

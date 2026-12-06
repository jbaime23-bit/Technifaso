import Link from "next/link";
import type { Metadata } from "next";
import { TRADE_CATEGORIES } from "@/lib/types";
import { slugifyTrade } from "@/lib/conseils-data";
import AdBanner from "@/components/AdBanner";

export const metadata: Metadata = {
  title: "Guides & Conseils par métier | TechniFaso",
  description:
    "Retrouvez nos guides pratiques de dépannage, sécurité et entretien pour chacun des 34 métiers techniques et artisanaux au Burkina Faso.",
};

export default function ConseilsIndexPage() {
  return (
    <main className="min-h-screen bg-[#EEF2F7] pb-14 text-slate-900">
      <header className="bg-blue-900 px-4 py-4 text-white shadow">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <Link href="/" className="text-lg font-black">
            Techni<span className="text-amber-400">Faso</span>
          </Link>
          <Link
            href="/"
            className="rounded-xl bg-blue-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            ← Retour à l&apos;annuaire
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-6 px-4 pt-8">
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-blue-800 p-6 text-white shadow-md">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Le réseau des techniciens et artisans du Burkina Faso
          </p>
          <h1 className="mt-2 text-2xl font-black sm:text-3xl">
            Guides &amp; Conseils pratiques par métier
          </h1>
          <p className="mt-2 text-sm text-blue-100">
            Sélectionnez un métier ci-dessous pour ouvrir sa fiche conseil dédiée (gestes
            d&apos;urgence, erreurs à éviter et entretien).
          </p>
        </div>

        <div className="space-y-5">
          {TRADE_CATEGORIES.map((group) => (
            <section
              key={group.category}
              className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm"
            >
              <h2 className="border-b border-slate-100 pb-2 text-lg font-black text-blue-900">
                {group.category}
              </h2>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {group.trades.map((trade) => (
                  <Link
                    key={trade}
                    href={`/conseils/${slugifyTrade(trade)}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-800 transition hover:border-blue-600 hover:bg-blue-900 hover:text-white"
                  >
                    <span>{trade}</span>
                    <span className="text-amber-500">→</span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Espace Google AdSense en bas de page */}
        <AdBanner placement="conseils-index-bottom" />
      </div>
    </main>
  );
}

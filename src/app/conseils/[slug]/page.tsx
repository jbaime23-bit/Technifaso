import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_CONSEILS, getConseilBySlug } from "@/lib/conseils-data";
import AdBanner from "@/components/AdBanner";

export function generateStaticParams() {
  return ALL_CONSEILS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const conseil = getConseilBySlug(slug);
  if (!conseil) return { title: "Guide introuvable | TechniFaso" };

  return {
    title: `Conseils ${conseil.trade} au Burkina Faso | TechniFaso`,
    description: conseil.summary,
  };
}

export default async function ConseilMetierPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const conseil = getConseilBySlug(slug);

  if (!conseil) {
    notFound();
  }

  const autresMetiers = ALL_CONSEILS.filter(
    (item) => item.category === conseil.category && item.slug !== conseil.slug
  );

  return (
    <main className="min-h-screen bg-[#EEF2F7] pb-14 text-slate-900">
      <header className="bg-blue-900 px-4 py-4 text-white shadow">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Link href="/" className="text-lg font-black">
            Techni<span className="text-amber-400">Faso</span>
          </Link>
          <Link
            href="/conseils"
            className="rounded-xl bg-blue-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-700"
          >
            ← Tous les métiers
          </Link>
        </div>
      </header>

      <article className="mx-auto max-w-3xl space-y-6 px-4 pt-8">
        {/* En-tête de l'article */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-900 to-blue-800 p-6 text-white shadow-md">
          <span className="inline-block rounded-full bg-amber-500 px-3 py-1 text-xs font-black uppercase text-slate-950">
            {conseil.category}
          </span>
          <h1 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">
            Conseils pratiques : {conseil.trade}
          </h1>
          <p className="mt-2 text-sm text-blue-100">{conseil.summary}</p>
          <p className="mt-3 text-xs font-semibold text-amber-300">
            ⏱️ Temps de lecture : {conseil.readTime} · Guide TechniFaso Burkina Faso
          </p>
        </div>

        {/* Section 1 : Gestes d'urgence */}
        <section className="rounded-2xl border border-amber-300 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-blue-900">
            1. Premiers réflexes en cas d&apos;urgence
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {conseil.urgences.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-black text-amber-600">⚡</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 2 : Erreurs à éviter */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-blue-900">
            2. Les erreurs à éviter absolument
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {conseil.erreursAEviter.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-black text-red-600">✕</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 3 : Entretien & Prévention */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-black text-blue-900">
            3. Entretien et prévention au Burkina Faso
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
            {conseil.entretienPrevention.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 font-black text-emerald-600">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 4 : Matériel conseillé */}
        <section className="rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <h2 className="text-base font-black text-blue-950">
            4. Équipements et matériel recommandés
          </h2>
          <ul className="mt-2.5 space-y-1.5 text-sm text-slate-800">
            {conseil.materielConseille.map((item, idx) => (
              <li key={idx}>• {item}</li>
            ))}
          </ul>
        </section>

        {/* Appel à l'action vers l'annuaire */}
        <div className="rounded-2xl bg-amber-500 p-5 text-slate-950 shadow">
          <h2 className="text-lg font-black">
            Besoin d&apos;un {conseil.trade.toLowerCase()} qualifié ?
          </h2>
          <p className="mt-1 text-sm font-medium">
            Contactez directement un professionnel vérifié près de chez vous sur TechniFaso.
          </p>
          <Link
            href="/"
            className="mt-4 inline-block rounded-xl bg-blue-900 px-5 py-3 text-sm font-black text-white shadow hover:bg-blue-800"
          >
            🔍 Trouver un {conseil.trade} maintenant
          </Link>
        </div>

        {/* Liens internes vers les autres métiers de la catégorie */}
        {autresMetiers.length > 0 && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-500">
              Autres guides dans la catégorie {conseil.category}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {autresMetiers.map((autre) => (
                <Link
                  key={autre.slug}
                  href={`/conseils/${autre.slug}`}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-900 hover:bg-blue-900 hover:text-white"
                >
                  {autre.trade}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Publicité Google AdSense en bas de chaque page conseil */}
        <AdBanner placement={`conseil-${conseil.slug}-bottom`} />
      </article>
    </main>
  );
      }
      

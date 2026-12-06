"use client";

import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import { useEffect, useMemo, useState } from "react";
import type { Technician } from "@/lib/types";
import { CITIES, TRADE_CATEGORIES } from "@/lib/types";
import { slugifyTrade } from "@/lib/conseils-data";

export default function HomePage() {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [search, setSearch] = useState("");
  const [trade, setTrade] = useState("");
  const [city, setCity] = useState("");
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revealedPhones, setRevealedPhones] = useState<Record<string, boolean>>({});
  const [renfortOpen, setRenfortOpen] = useState(false);
  const [renfortTrade, setRenfortTrade] = useState("");
  const [renfortCity, setRenfortCity] = useState("Ouagadougou");
  const [renfortDetails, setRenfortDetails] = useState("");

  useEffect(() => {
    fetch("/api/technicians")
      .then((res) => (res.ok ? res.json() : []))
      .then((data: Technician[]) => setTechnicians(data))
      .catch(() => setTechnicians([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("fr");
    return technicians.filter((person) => {
      const text = `${person.name} ${person.trade} ${person.city ?? ""} ${person.neighborhood} ${person.description}`.toLocaleLowerCase("fr");
      const okTerm = !term || text.includes(term);
      const okTrade = !trade || person.trade === trade;
      const okCity = !city || person.city === city || person.neighborhood.toLocaleLowerCase("fr").includes(city.toLocaleLowerCase("fr"));
      const okEmerg = !emergencyOnly || person.emergency;
      return okTerm && okTrade && okCity && okEmerg;
    });
  }, [technicians, search, trade, city, emergencyOnly]);

  function handleLancerRenfort(e: React.FormEvent) {
    e.preventDefault();
    if (renfortTrade) setTrade(renfortTrade);
    if (renfortCity) setCity(renfortCity);
    setRenfortOpen(false);
    document.getElementById("liste-professionnels")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#EEF2F7] pb-14 text-slate-900">
      <header className="sticky top-0 z-30 w-full border-b border-blue-800 bg-blue-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-xl font-black tracking-tight text-white">
            Techni<span className="text-amber-400">Faso</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link href="/conseils" className="rounded-xl bg-blue-800 px-3 py-2 text-xs font-bold text-white hover:bg-blue-700 sm:text-sm">
              Conseils
            </Link>
            <Link href="/inscription" className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 shadow-sm hover:bg-amber-400 sm:text-sm">
              + Pro
            </Link>
          </div>
        </div>
      </header>

      <section className="w-full bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 px-4 pb-16 pt-8 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-blue-950/60 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <span>🇧🇫</span>
            <span>Le réseau des techniciens et artisans du Burkina Faso</span>
          </div>
          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Trouvez le bon professionnel.
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-blue-100 sm:text-base">
            Des artisans et techniciens qualifiés à Ouagadougou, Bobo-Dioulasso, Koudougou, Kaya, Ouahigouya, Banfora et partout au Burkina Faso.
          </p>
        </div>
      </section>
            <div className="mx-auto -mt-10 grid max-w-7xl gap-6 px-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="space-y-6">
          <div className="rounded-2xl border border-blue-200 bg-white p-4 shadow-lg">
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ex. panne courant, fuite d'eau, clim..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
              <select
                aria-label="Filtrer par métier"
                value={trade}
                onChange={(e) => setTrade(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="">Tous les métiers</option>
                {TRADE_CATEGORIES.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.trades.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <select
                aria-label="Filtrer par ville"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="">Toutes les villes / quartiers</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setEmergencyOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                  emergencyOnly ? "bg-amber-500 text-slate-950 shadow-sm" : "border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                }`}
              >
                <span>⚡ SOS Urgence 24h/24 {emergencyOnly ? "(Actif)" : ""}</span>
              </button>
              {(search || trade || city || emergencyOnly) && (
                <button
                  type="button"
                  onClick={() => { setSearch(""); setTrade(""); setCity(""); setEmergencyOnly(false); }}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>
          </div>

          <AdBanner placement="filters-top" />

          <div className="overflow-hidden rounded-2xl border-2 border-amber-500 bg-white shadow-md">
            <div className="bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-3 text-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-black sm:text-lg">🤝 Besoin de renfort sur un chantier ?</h2>
                  <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                    Trouvez rapidement un collègue disponible pour terminer votre travail.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRenfortOpen((prev) => !prev)}
                    className="rounded-xl bg-blue-900 px-4 py-2.5 text-xs font-black text-white shadow hover:bg-blue-800 sm:text-sm"
                  >
                    {renfortOpen ? "Fermer" : "Lancer une alerte renfort"}
                  </button>
                  <Link href="/sous-traitance" className="rounded-xl border border-slate-900/20 bg-white/80 px-3 py-2.5 text-xs font-bold text-slate-900 hover:bg-white sm:text-sm">
                    Espace sous-traitance
                  </Link>
                </div>
              </div>
            </div>

            {renfortOpen && (
              <form onSubmit={handleLancerRenfort} className="space-y-3 border-b border-slate-200 bg-amber-50/60 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">Métier recherché en renfort</label>
                    <select
                      required
                      value={renfortTrade}
                      onChange={(e) => setRenfortTrade(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"
                    >
                      <option value="">Choisir le métier...</option>
                      {TRADE_CATEGORIES.map((group) => (
                        <optgroup key={group.category} label={group.category}>
                          {group.trades.map((item) => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">Ville du chantier</label>
                    <select
                      value={renfortCity}
                      onChange={(e) => setRenfortCity(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Précision sur le besoin (pré-remplie dans WhatsApp)</label>
                  <input
                    type="text"
                    value={renfortDetails}
                    onChange={(e) => setRenfortDetails(e.target.value)}
                    placeholder="Ex. Besoin d'un renfort urgent aujourd'hui au quartier Pissy..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"
                  />
                </div>
                <button type="submit" className="w-full rounded-xl bg-blue-900 px-4 py-3 text-sm font-black text-white shadow hover:bg-blue-800">
                  🔍 Afficher les techniciens disponibles pour le renfort
                </button>
              </form>
            )}

            <div className="p-3">
              <AdBanner placement="renfort-section" />
            </div>
          </div>
                    <div id="liste-professionnels" className="scroll-mt-20">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-black text-slate-900">Professionnels</h2>
              <span className="rounded-full bg-blue-900 px-3 py-1 text-xs font-bold text-white">{filtered.length} résultat(s)</span>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm font-semibold text-slate-600">
                Chargement des profils…
              </div>
            ) : filtered.length ? (
              <div className="flex flex-col gap-4">
                {filtered.map((person) => {
                  const cleanPhone = person.phone.replace(/\D/g, "");
                  const msg = renfortDetails
                    ? `Bonjour ${person.name}, je vous contacte via TechniFaso pour un renfort sur un chantier (${renfortDetails}). Êtes-vous disponible ?`
                    : `Bonjour ${person.name}, j'ai trouvé votre profil sur TechniFaso (${person.trade}).`;

                  return (
                    <article key={person.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-blue-300 hover:shadow-md">
                      <div className="flex items-start gap-3.5">
                        {person.profile_photo ? (
                          <img src={person.profile_photo} alt={person.name} className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-20 sm:w-20" />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-black text-blue-900 sm:h-20 sm:w-20">
                            {person.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className="text-base font-black text-slate-900 sm:text-lg">{person.name}</h3>
                            {person.verified && <span className="rounded-full bg-blue-900 px-2.5 py-0.5 text-[11px] font-bold text-white">✓ Vérifié</span>}
                            {person.emergency && <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">⚡ 24/7</span>}
                          </div>
                          <p className="mt-0.5 text-sm font-bold text-blue-800">{person.trade}</p>
                          <p className="text-xs font-medium text-slate-500">
                            {person.city ? `${person.city} · ` : ""}{person.neighborhood}{person.experience > 0 ? ` · ${person.experience} an(s) d'expérience` : ""}
                          </p>
                        </div>
                      </div>

                      {person.description && <p className="mt-3 text-sm leading-relaxed text-slate-700">{person.description}</p>}

                      <div className="mt-4 grid grid-cols-[1fr_1fr_1fr_auto] gap-2">
                        <a href={`tel:${person.phone}`} className="flex items-center justify-center rounded-xl bg-blue-900 px-2.5 py-2.5 text-center text-xs font-bold text-white hover:bg-blue-800 sm:text-sm">
                          📞 Appeler
                        </a>
                        <button
                          type="button"
                          onClick={() => setRevealedPhones((prev) => ({ ...prev, [person.id]: !prev[person.id] }))}
                          className="flex items-center justify-center rounded-xl border border-amber-400 bg-amber-100 px-2.5 py-2.5 text-center text-xs font-extrabold text-amber-950 hover:bg-amber-200 sm:text-sm"
                        >
                          {revealedPhones[person.id] ? person.phone : "📱 Numéro"}
                        </button>
                        <a
                          href={`https://wa.me{cleanPhone}?text=${encodeURIComponent(msg)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center rounded-xl bg-emerald-600 px-2.5 py-2.5 text-center text-xs font-bold text-white hover:bg-emerald-700 sm:text-sm"
                        >
                          💬 WhatsApp
                        </a>
                        <button
                          type="button"
                          aria-label={`Partager le profil de ${person.name}`}
                          title="Partager cette fiche"
                          onClick={() => {
                            const shareText = `${person.name} (${person.trade}) à ${person.city || person.neighborhood} - Tél: ${person.phone} via TechniFaso`;
                            const shareUrl = window.location.origin;
                            if (navigator.share) {
                              navigator.share({ title: `${person.name} - TechniFaso`, text: shareText, url: shareUrl }).catch(() => {});
                            } else {
                              navigator.clipboard?.writeText(`${shareText} (${shareUrl})`);
                              alert("Fiche du technicien copiée ! Vous pouvez la coller pour la partager.");
                            }
                          }}
                          className="flex items-center justify-center rounded-xl border border-blue-300 bg-blue-50 px-3 py-2.5 text-sm font-black text-blue-900 hover:bg-blue-100"
                        >
                          🔗
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600">
                Aucun professionnel ne correspond à votre recherche. Essayez un autre métier ou une autre ville.
              </div>
            )}
          </div>

          <section className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Guides pratiques &amp; Sécurité</p>
                <h2 className="text-lg font-black text-slate-900">Conseils dédiés par métier (34 guides)</h2>
              </div>
              <Link href="/conseils" className="rounded-xl bg-blue-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-blue-800">
                Voir tous les guides →
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {TRADE_CATEGORIES.flatMap((g) => g.trades).slice(0, 12).map((item) => (
                <Link
                  key={item}
                  href={`/conseils/${slugifyTrade(item)}`}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-900 hover:bg-blue-900 hover:text-white"
                >
                  {item}
                </Link>
              ))}
            </div>
          </section>
        </section>

        <aside className="hidden space-y-4 xl:block">
          <AdBanner placement="desktop-sidebar" />
          <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
            <h2 className="font-black text-slate-900">Vous êtes professionnel ?</h2>
            <p className="mt-2 text-sm text-slate-600">Inscrivez votre activité sur le réseau des techniciens et artisans du Burkina Faso.</p>
            <Link href="/inscription" className="mt-4 block w-full rounded-xl bg-amber-500 px-4 py-3 text-center font-black text-slate-950 hover:bg-amber-400">
              Ajouter mon profil
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
                              }

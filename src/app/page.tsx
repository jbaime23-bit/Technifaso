"use client";

import Link from "next/link";
import BanniereQuincaillerie from "@/components/BanniereQuincaillerie";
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

  // État pour le coin "Besoin de renfort sur un chantier"
  const [renfortOpen, setRenfortOpen] = useState(false);
  const [renfortTrade, setRenfortTrade] = useState("");
  const [renfortCity, setRenfortCity] = useState("Ouagadougou");
  const [renfortDetails, setRenfortDetails] = useState("");

  useEffect(() => {
    fetch("/api/technicians")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Technician[]) => setTechnicians(data))
      .catch(() => setTechnicians([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("fr");
    return technicians.filter((person) => {
      const matchesTerm =
        !term ||
        `${person.name} ${person.trade} ${person.city ?? ""} ${person.neighborhood} ${person.description}`
          .toLocaleLowerCase("fr")
          .includes(term);
      const matchesTrade = !trade || person.trade === trade;
      const matchesCity =
        !city ||
        person.city === city ||
        person.neighborhood.toLocaleLowerCase("fr").includes(city.toLocaleLowerCase("fr"));
      const matchesEmergency = !emergencyOnly || person.emergency;

      return matchesTerm && matchesTrade && matchesCity && matchesEmergency;
    });
  }, [technicians, search, trade, city, emergencyOnly]);

  function handleLancerRenfort(e: React.FormEvent) {
    e.preventDefault();
    if (renfortTrade) setTrade(renfortTrade);
    if (renfortCity) setCity(renfortCity);
    setRenfortOpen(false);
    const listSection = document.getElementById("liste-professionnels");
    if (listSection) {
      listSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <main className="min-h-screen bg-[#EEF2F7] pb-14 text-slate-900">
      {/* Barre supérieure Bleu Royal */}
      <header className="sticky top-0 z-30 border-b border-blue-800 bg-blue-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link href="/" className="text-xl font-black tracking-tight text-white">
            Techni<span className="text-amber-400">Faso</span>
          </Link>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/conseils"
              className="rounded-xl bg-blue-800 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700 sm:text-sm"
            >
              Conseils
            </Link>
            <Link
              href="/inscription"
              className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-black text-slate-950 shadow-sm transition hover:bg-amber-400 sm:text-sm"
            >
              + Pro
            </Link>
          </div>
        </div>
      </header>

      {/* Bannière Hero Bleu Royal Vif */}
      <section className="bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 px-4 pb-16 pt-8 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-blue-950/60 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <span>🇧🇫</span>
            <span>Le réseau des techniciens et artisans du Burkina Faso</span>
          </div>

          <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            Trouvez le bon professionnel.
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-blue-100 sm:text-base">
            Des artisans et techniciens qualifiés à Ouagadougou, Bobo-Dioulasso, Koudougou, Kaya,
            Ouahigouya, Banfora et partout au Burkina Faso.
          </p>
        </div>
      </section>

      <div className="mx-auto -mt-10 grid max-w-7xl gap-6 px-4 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="space-y-6">
          {/* Carte de recherche flottante */}
          <div className="rounded-2xl border border-blue-200 bg-white p-4 shadow-lg">
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Ex. panne courant, fuite d'eau, clim..."
                className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              />

              <select
                aria-label="Filtrer par métier"
                value={trade}
                onChange={(event) => setTrade(event.target.value)}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="">Tous les métiers</option>
                {TRADE_CATEGORIES.map((group) => (
                  <optgroup key={group.category} label={group.category}>
                    {group.trades.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>

              <select
                aria-label="Filtrer par ville"
                value={city}
                onChange={(event) => setCity(event.target.value)}
                className="rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                <option value="">Toutes les villes / quartiers</option>
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setEmergencyOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                  emergencyOnly
                    ? "bg-amber-500 text-slate-950 shadow-sm"
                    : "border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                }`}
              >
                <span>⚡ SOS Urgence 24h/24</span>
                <span>{emergencyOnly ? "(Actif)" : ""}</span>
              </button>

              {(search || trade || city || emergencyOnly) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setTrade("");
                    setCity("");
                    setEmergencyOnly(false);
                  }}
                  className="text-xs font-bold text-blue-700 hover:underline"
                >
                  Réinitialiser les filtres
                </button>
              )}
            </div>
          </div>

          <BanniereQuincaillerie />

          {/* Coin Besoin de renfort sur un chantier + Publicité Google AdSense */}
          <div className="overflow-hidden rounded-2xl border-2 border-amber-500 bg-white shadow-md">
            <div className="bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-3 text-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-black sm:text-lg">
                    🤝 Besoin de renfort sur un chantier ?
                  </h2>
                  <p className="text-xs font-semibold text-slate-900 sm:text-sm">
                    Trouvez rapidement un collègue disponible pour terminer votre travail.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRenfortOpen((prev) => !prev)}
                    className="rounded-xl bg-blue-900 px-4 py-2.5 text-xs font-black text-white shadow transition hover:bg-blue-800 sm:text-sm"
                  >
                    {renfortOpen ? "Fermer" : "Lancer une alerte renfort"}
                  </button>
                  <Link
                    href="/sous-traitance"
                    className="rounded-xl border border-slate-900/20 bg-white/80 px-3 py-2.5 text-xs font-bold text-slate-900 hover:bg-white sm:text-sm"
                  >
                    Espace sous-traitance
                  </Link>
                </div>
              </div>
            </div>

            {renfortOpen && (
              <form
                onSubmit={handleLancerRenfort}
                className="space-y-3 border-b border-slate-200 bg-amber-50/60 p-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Métier recherché en renfort
                    </label>
                    <select

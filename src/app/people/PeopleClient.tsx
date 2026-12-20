"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getProfile, profiles } from "@/lib/profiles";

type Lang = "id" | "en";

const FILTER_KEYS = ["q", "city", "univ", "major", "year"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

function uniqSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export default function PeopleClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeId = searchParams.get("profile");
  const active = useMemo(() => getProfile(activeId), [activeId]);

  const [lang, setLang] = useState<Lang>("id");
  const [copied, setCopied] = useState(false);

  // ---- M3: filter state, initialized from URL ----
  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const lastPushedQ = useRef(searchParams.get("q") ?? "");
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [univ, setUniv] = useState(searchParams.get("univ") ?? "");
  const [major, setMajor] = useState(searchParams.get("major") ?? "");
  const [year, setYear] = useState(searchParams.get("year") ?? "");

  const setFilter = useCallback(
    (key: FilterKey, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  // FIXED: debounce — push q to the URL only 300ms after typing stops,
  // instead of firing router.replace on every keystroke (caused typing lag)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (q !== lastPushedQ.current) {
        lastPushedQ.current = q;
        setFilter("q", q);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [q, setFilter]);

  // Keep filter inputs in sync when URL changes (back/forward, shared links)
  // FIXED: guard q so the debounce push doesn't reset the input mid-typing
  useEffect(() => {
    const urlQ = searchParams.get("q") ?? "";
    if (urlQ !== lastPushedQ.current) setQ(urlQ);
    setCity(searchParams.get("city") ?? "");
    setUniv(searchParams.get("univ") ?? "");
    setMajor(searchParams.get("major") ?? "");
    setYear(searchParams.get("year") ?? "");
  }, [searchParams]);

  // ---- M3: dynamic filter options from the data ----
  const cityOptions = useMemo(() => uniqSorted(profiles.map((p) => p.city)), []);
  const univOptions = useMemo(
    () => uniqSorted(profiles.map((p) => p.university)),
    []
  );
  const majorOptions = useMemo(() => uniqSorted(profiles.map((p) => p.major)), []);
  const yearOptions = useMemo(() => uniqSorted(profiles.map((p) => p.year)), []);

  // ---- M3: combined filtering (search + selects, AND logic) ----
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return profiles.filter((p) => {
      if (city && p.city !== city) return false;
      if (univ && p.university !== univ) return false;
      if (major && p.major !== major) return false;
      if (year && p.year !== year) return false;
      if (needle) {
        const haystack = [
          p.name,
          p.university,
          p.major,
          p.city,
          p.background,
          ...p.topics,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [q, city, univ, major, year]);

  const hasActiveFilters =
    Boolean(q) || Boolean(city) || Boolean(univ) || Boolean(major) || Boolean(year);

  const resetFilters = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    FILTER_KEYS.forEach((k) => params.delete(k));
    lastPushedQ.current = ""; // FIXED: keep the ref in sync on reset
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  useEffect(() => {
    setCopied(false);
  }, [activeId, lang]);

  const openProfile = useCallback(
    (id: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("profile", id);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const closeModal = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete("profile");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, closeModal]);

  const copyIcebreaker = async () => {
    if (!active) return;
    const text = lang === "id" ? active.icebreaker.id : active.icebreaker.en;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectClass =
    "rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 focus:border-neutral-400 focus:outline-none";

  return (
    <>
      <header className="mb-8">
        <h1 className="text-2xl font-bold">People</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Click a card to view the full profile and conversation starters.
        </p>
        <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800">
          Sample data
        </p>
      </header>

      {/* ---- M3: search + filter bar ---- */}
      <section className="mb-6 space-y-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search for names, universities, majors, topics…"
          className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm focus:border-neutral-400 focus:outline-none"
          aria-label="Search people"
        />
        <div className="flex flex-wrap gap-2">
          <select
            value={city}
            onChange={(e) => setFilter("city", e.target.value)}
            className={selectClass}
            aria-label="Filter city"
          >
            <option value="">All cities</option>
            {cityOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select
            value={univ}
            onChange={(e) => setFilter("univ", e.target.value)}
            className={selectClass}
            aria-label="Filter university"
          >
            <option value="">All universities</option>
            {univOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
          <select
            value={major}
            onChange={(e) => setFilter("major", e.target.value)}
            className={selectClass}
            aria-label="Filter major"
          >
            <option value="">All majors</option>
            {majorOptions.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setFilter("year", e.target.value)}
            className={selectClass}
            aria-label="Filter level"
          >
            <option value="">All levels</option>
            {yearOptions.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-50"
            >
              Reset
            </button>
          )}
        </div>
        <p className="text-xs text-neutral-500">
          {filtered.length} of {profiles.length} people
        </p>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 p-10 text-center">
          <p className="font-medium text-neutral-700">No Result</p>
          <p className="mt-1 text-sm text-neutral-500">
            Try changing the keywords or resetting the filters.
          </p>
        </div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => openProfile(p.id)}
                className="h-full w-full rounded-xl border border-neutral-200 bg-white p-4 text-left transition hover:border-neutral-400 hover:shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.photo}
                      alt={p.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{p.name}</p>
                    <p className="truncate text-sm text-neutral-600">{p.university}</p>
                    <p className="truncate text-xs text-neutral-500">
                      {p.city} · {p.year}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
          onClick={closeModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="profile-modal-title" className="text-xl font-bold">
                  {active.name}
                </h2>
                <p className="text-sm text-neutral-600">{active.university}</p>
                <p className="text-xs text-neutral-500">
                  {active.city} · {active.major} · {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              {active.background}
            </p>

            {active.topics.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {active.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-700"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            )}

            <section className="mt-5 rounded-xl border border-neutral-200 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">Icebreaker</h3>
                <div className="flex rounded-lg border border-neutral-200 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setLang("id")}
                    aria-pressed={lang === "id"}
                    className={`rounded-md px-2 py-1 ${
                      lang === "id" ? "bg-neutral-900 text-white" : "text-neutral-600"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    aria-pressed={lang === "en"}
                    className={`rounded-md px-2 py-1 ${
                      lang === "en" ? "bg-neutral-900 text-white" : "text-neutral-600"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-800">
                {lang === "id" ? active.icebreaker.id : active.icebreaker.en}
              </p>
              <button
                type="button"
                onClick={copyIcebreaker}
                className="mt-3 rounded-lg bg-neutral-900 px-3 py-2 text-xs font-medium text-white hover:bg-neutral-700"
              >
                {copied ? "Copied ✓" : "Copy icebreaker"}
              </button>
            </section>

            {active.socials.length > 0 ? (
              <section className="mt-5">
                <h3 className="text-sm font-semibold">Social Links</h3>
                <ul className="mt-2 space-y-1.5">
                  {active.socials.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 underline-offset-2 hover:underline"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : (
              <p className="mt-5 text-sm text-neutral-500">
                No public social links yet.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

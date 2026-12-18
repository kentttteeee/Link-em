"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { getProfile, profiles } from "@/lib/profiles";

type Lang = "id" | "en";

export default function PeopleClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeId = searchParams.get("profile");
  const active = useMemo(() => getProfile(activeId), [activeId]);

  const [lang, setLang] = useState<Lang>("id");
  const [copied, setCopied] = useState(false);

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

  return (
    <>
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Orang</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Klik kartu untuk melihat profil lengkap dan ide pembuka percakapan.
        </p>
        <p className="mt-2 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs text-amber-800">
          Sample data — belum tersambung ke Supabase
        </p>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profiles.map((p) => (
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
                aria-label="Tutup"
                className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-700">{active.background}</p>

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
                {copied ? "✓ Tersalin!" : "Salin icebreaker"}
              </button>
            </section>

            {active.socials.length > 0 ? (
              <section className="mt-5">
                <h3 className="text-sm font-semibold">Tautan sosial</h3>
                <ul className="mt-2 space-y-1.5">
                  {active.socials.map((s) => (
                    <li key={s.url}>
                      <a
                        href={s.url}
                        target={s.platform === "email" ? undefined : "_blank"}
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
              <p className="mt-5 text-sm text-neutral-500">Belum ada tautan sosial publik.</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
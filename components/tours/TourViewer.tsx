"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, LinkSimple, MapPin } from "@phosphor-icons/react";
import { loadPannellum, type PannellumViewer } from "@/lib/tours/pannellum";
import { credits, pannellumScenes, tours, type Tour } from "@/lib/tours/data";

/** Full 360° tour: panorama, glass room list, tour switcher and photo credit. */
export function TourViewer({ tour }: { tour: Tour }) {
  const ref = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<PannellumViewer | undefined>(undefined);
  const router = useRouter();
  const [scene, setScene] = useState<string>();
  const [error, setError] = useState<string>();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let viewer: PannellumViewer | undefined;
    let cancelled = false;
    const asked = new URLSearchParams(window.location.search).get("scene");
    const first = asked && tour.scenes.some((s) => s.id === asked) ? asked : tour.firstScene;
    loadPannellum()
      .then((p) => {
        if (cancelled || !ref.current) return;
        viewer = p.viewer(ref.current, {
          default: { firstScene: first, sceneFadeDuration: 700, autoLoad: true, compass: false },
          scenes: pannellumScenes(tour),
        });
        viewerRef.current = viewer;
        const mark = () => setScene(viewer!.getScene());
        viewer.on("load", mark);
        viewer.on("scenechange", mark);
        viewer.on("error", (m) => setError(String(m ?? "This room could not be shown.")));
      })
      .catch((e: Error) => setError(e.message));
    return () => {
      cancelled = true;
      viewer?.destroy();
      viewerRef.current = undefined;
    };
  }, [tour]);

  /* Keep the current room in the address bar, so a copied link opens on it. */
  useEffect(() => {
    if (!scene) return;
    const u = new URL(window.location.href);
    u.searchParams.set("scene", scene);
    window.history.replaceState(window.history.state, "", u);
  }, [scene]);

  const current = tour.scenes.find((s) => s.id === scene);
  const credit = current?.credit ? credits[current.credit] : undefined;

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", window.location.href);
    }
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[var(--radius-panel)] bg-ink">
      <div className="tour-viewer absolute inset-0">
        <div ref={ref} className="h-full w-full" />
      </div>

      {!scene && !error && (
        <div className="absolute inset-0 grid place-items-center text-sm text-canvas/70 pointer-events-none">
          Loading the tour…
        </div>
      )}
      {error && (
        <div className="absolute inset-0 grid place-items-center bg-ink p-8 text-center text-sm text-canvas/80">{error}</div>
      )}

      {/* Room list */}
      <aside
        aria-label="Rooms in this tour"
        className="glass absolute z-10 left-3 right-3 bottom-3 md:left-auto md:bottom-auto md:top-4 md:right-4 md:w-72 p-4"
      >
        <Link
          href="/products/tours#demos"
          className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-steel-dark dark:text-steel hover:underline mb-3"
        >
          <ArrowLeft size={12} weight="bold" /> All tours
        </Link>
        <label className="block">
          <span className="sr-only">Choose a tour</span>
          <select
            value={tour.id}
            onChange={(e) => router.push(`/products/tours/${e.target.value}`)}
            className="w-full rounded-[var(--radius-input)] border border-navy/15 dark:border-white/15 bg-white/50 dark:bg-white/5 text-ink dark:text-canvas px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-steel"
          >
            {tours.map((t) => (
              <option key={t.id} value={t.id} className="text-ink">
                {t.title}
              </option>
            ))}
          </select>
        </label>
        <ul className="mt-3 flex md:flex-col gap-1 overflow-x-auto md:overflow-visible" role="list">
          {tour.scenes.map((s) => {
            const active = s.id === scene;
            return (
              <li key={s.id} className="shrink-0">
                <button
                  type="button"
                  aria-current={active}
                  onClick={() => viewerRef.current?.loadScene(s.id)}
                  className={`w-full flex items-center gap-2 text-left px-3 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-250 ${
                    active
                      ? "bg-steel/20 text-navy dark:text-canvas"
                      : "text-ink/65 dark:text-canvas/65 hover:text-ink dark:hover:text-canvas hover:bg-steel/10"
                  }`}
                >
                  <MapPin size={15} weight={active ? "fill" : "duotone"} className="text-steel shrink-0" />
                  {s.title}
                </button>
              </li>
            );
          })}
        </ul>
        <div className="hidden md:flex gap-2 mt-4">
          <button
            type="button"
            onClick={copy}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold bg-navy/10 dark:bg-white/10 text-navy dark:text-canvas hover:bg-navy/20 dark:hover:bg-white/15 transition-colors active:scale-[0.97]"
          >
            {copied ? <Check size={13} weight="bold" /> : <LinkSimple size={13} weight="bold" />}
            {copied ? "Copied" : "Copy link"}
          </button>
          <Link
            href="/contact"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold bg-navy text-white hover:bg-ink transition-colors active:scale-[0.97]"
          >
            Get one <ArrowUpRight size={11} weight="bold" />
          </Link>
        </div>
      </aside>

      {credit && (
        <p className="hidden md:block absolute z-10 left-3 bottom-3 max-w-[60%] rounded-full bg-ink/70 backdrop-blur-sm px-3 py-1.5 text-[11px] text-canvas/80">
          Sample photo: {credit.author} ·{" "}
          {credit.licenseUrl ? (
            <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-steel hover:underline">
              {credit.license}
            </a>
          ) : (
            credit.license
          )}{" "}
          ·{" "}
          <a href={credit.source} target="_blank" rel="noopener noreferrer" className="text-steel hover:underline">
            Source
          </a>
        </p>
      )}
    </div>
  );
}

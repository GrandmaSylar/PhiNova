/**
 * 360° tour content. Exported from the Brauch repo (tools/export_tours.py) into content/tours/;
 * edit the tours there, then re-export. Panoramas live in public/tour-assets/panos/.
 */
import manifest from "@/content/tours/tours.json";
import creditData from "@/content/tours/credits.json";

/** A hotspot with `to` links to another scene; one without is an info pin (a label such as "Beach"). */
export interface Hotspot { to?: string; yaw: number; pitch?: number; text: string }
export interface Scene {
  id: string; title: string; panorama: string; credit?: string;
  yaw?: number; pitch?: number; hfov?: number; hotSpots?: Hotspot[];
}
export interface Tour { id: string; title: string; summary: string; firstScene: string; cover?: string; scenes: Scene[] }
export interface Credit { title: string; author: string; license: string; licenseUrl?: string; source: string }

export const tours = manifest.tours as Tour[];
export const credits = creditData as Record<string, Credit>;
export const findTour = (id?: string) => tours.find((t) => t.id === id);
export const coverScene = (t: Tour) => t.scenes.find((s) => s.id === (t.cover || t.firstScene)) ?? t.scenes[0];

/** Pannellum scene config for a tour. Titles are left out: the page shows its own room list. */
export function pannellumScenes(t: Tour) {
  return Object.fromEntries(
    t.scenes.map((s) => [
      s.id,
      {
        type: "equirectangular", panorama: s.panorama, yaw: s.yaw ?? 0, pitch: s.pitch ?? 0, hfov: s.hfov ?? 100,
        hotSpots: (s.hotSpots ?? []).map((h) => (h.to
          ? { type: "scene", sceneId: h.to, yaw: h.yaw, pitch: h.pitch ?? 0, text: h.text }
          : { type: "info", yaw: h.yaw, pitch: h.pitch ?? 0, text: h.text })),
      },
    ])
  );
}

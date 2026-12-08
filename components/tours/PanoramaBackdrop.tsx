"use client";

import { useEffect, useRef } from "react";
import { loadPannellum, type PannellumViewer } from "@/lib/tours/pannellum";

/** A live 360° panorama that turns slowly. Draggable; holds still for reduced motion. */
export function PanoramaBackdrop({
  panorama,
  yaw = 0,
  className = "",
}: {
  panorama: string;
  yaw?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let viewer: PannellumViewer | undefined;
    let cancelled = false;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    loadPannellum()
      .then((p) => {
        if (cancelled || !ref.current) return;
        viewer = p.viewer(ref.current, {
          type: "equirectangular", panorama, autoLoad: true, yaw, pitch: 0, hfov: 100,
          showControls: false, mouseZoom: false, keyboardZoom: false, showFullscreenCtrl: false,
          autoRotate: still ? 0 : -1.5, autoRotateInactivityDelay: 4000,
        });
      })
      .catch(() => {
        /* the panel's background remains */
      });
    return () => {
      cancelled = true;
      viewer?.destroy();
    };
  }, [panorama, yaw]);

  // Pannellum makes its container position:relative, so it gets an inner element.
  return (
    <div className={`tour-backdrop ${className}`} aria-label="Sample 360° room. Drag to look around." role="img">
      <div ref={ref} className="h-full w-full" />
    </div>
  );
}

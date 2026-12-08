/**
 * Loads the vendored Pannellum 360° viewer (public/tour-assets/pannellum, MIT) once, on demand,
 * in the browser only. It is served from this site, so it passes the CSP (script-src 'self').
 */

export interface PannellumViewer {
  on(event: "load" | "scenechange" | "error", cb: (arg?: unknown) => void): void;
  loadScene(id: string): void;
  getScene(): string;
  destroy(): void;
}
interface Pannellum {
  viewer(el: HTMLElement, config: Record<string, unknown>): PannellumViewer;
}
declare global {
  interface Window {
    pannellum?: Pannellum;
  }
}

let loading: Promise<Pannellum> | null = null;

export function loadPannellum(): Promise<Pannellum> {
  if (window.pannellum) return Promise.resolve(window.pannellum);
  loading ??= new Promise((resolve, reject) => {
    const css = Object.assign(document.createElement("link"), {
      rel: "stylesheet",
      href: "/tour-assets/pannellum/pannellum.css",
    });
    const js = Object.assign(document.createElement("script"), {
      src: "/tour-assets/pannellum/pannellum.js",
      async: true,
    });
    js.onload = () => (window.pannellum ? resolve(window.pannellum) : reject(new Error("viewer missing")));
    js.onerror = () => {
      loading = null;
      reject(new Error("The 360° viewer could not be loaded."));
    };
    document.head.append(css, js);
  });
  return loading;
}

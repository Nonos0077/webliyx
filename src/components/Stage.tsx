"use client";

import { useEffect, useRef } from "react";

/**
 * Scène persistante : montée dans le layout, elle survit aux changements de page.
 * Deux rôles, indépendants l'un de l'autre :
 *  - accorder la couleur du fond et de la navigation à la section visible ;
 *  - afficher le buste 3D (chargé à part, ignoré sans WebGL).
 */
export function Stage() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let lastY = window.scrollY;
    const sync = () => {
      raf = 0;
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6) {
        root.dataset.scroll = y > lastY && y > 80 ? "down" : "up";
        lastY = y;
      }
      const vh = window.innerHeight;
      let nav = "";
      for (const el of document.querySelectorAll<HTMLElement>("[data-ground]")) {
        if (el === root) continue;
        const r = el.getBoundingClientRect();
        const ground = el.dataset.ground ?? "";
        const opaque = el.dataset.scene === "none";
        if (!opaque && r.top < vh * 0.55 && r.bottom > vh * 0.2) root.dataset.ground = ground;
        if (opaque && r.top < 40 && r.bottom > 40) nav = ground;
      }
      root.dataset.nav = nav || root.dataset.ground || "red";
    };
    const request = () => {
      raf ||= requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    const observer = new MutationObserver(request);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["data-ground"],
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const abort = new AbortController();
    let stop: (() => void) | undefined;
    import("@/three/engine")
      .then(({ startEngine }) => startEngine(canvas, abort.signal))
      .then((dispose) => {
        if (abort.signal.aborted) return dispose();
        stop = dispose;
        canvas.dataset.ready = "true";
      })
      .catch((error) => {
        if (abort.signal.aborted) return;
        console.warn("Scène 3D indisponible :", error);
        document.documentElement.dataset.webgl = "off";
      });
    return () => {
      abort.abort();
      stop?.();
    };
  }, []);

  return <canvas ref={ref} className="stage" aria-hidden="true" />;
}

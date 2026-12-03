import { useEffect, useState, type RefObject } from "react";
import { useIsMobile } from "./useIsMobile";

function prefersReducedMotion() {
   return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function saveData() {
   const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
   return Boolean(nav.connection?.saveData);
}

/** 3D only on desktop-class devices that haven't asked for less motion or data. */
export function use3DEnabled() {
   const isMobile = useIsMobile();
   const [reduced, setReduced] = useState(() => prefersReducedMotion() || saveData());

   useEffect(() => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const handler = () => setReduced(mq.matches || saveData());
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
   }, []);

   return !isMobile && !reduced;
}

const INTERACTION_EVENTS = ["pointermove", "pointerdown", "wheel", "scroll", "keydown", "touchstart"] as const;

/**
 * True after the visitor first interacts with the page (or after `fallbackMs` once loaded).
 * Three.js takes ~1-2 s of main-thread work to boot, so we keep it off the critical path:
 * the poster looks identical until then.
 */
export function useInteractionReady(fallbackMs = 8000) {
   const [ready, setReady] = useState(false);

   useEffect(() => {
      if (ready) return;
      const go = () => setReady(true);
      INTERACTION_EVENTS.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
      const timer = setTimeout(go, fallbackMs);
      return () => {
         clearTimeout(timer);
         INTERACTION_EVENTS.forEach((e) => window.removeEventListener(e, go));
      };
   }, [ready, fallbackMs]);

   return ready;
}

/** True once the browser is idle after the page load, so 3D never competes with first paint. */
export function useIdleReady(delay = 0) {
   const [ready, setReady] = useState(false);

   useEffect(() => {
      let idleId: number | undefined;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const go = () => {
         timer = setTimeout(() => {
            if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2000 });
            else setReady(true);
         }, delay);
      };
      if (document.readyState === "complete") go();
      else window.addEventListener("load", go, { once: true });
      return () => {
         window.removeEventListener("load", go);
         if (timer) clearTimeout(timer);
         if (idleId !== undefined) window.cancelIdleCallback(idleId);
      };
   }, [delay]);

   return ready;
}

/** Tracks visibility. `once` keeps it true after the first intersection (for lazy mounting). */
export function useInView(ref: RefObject<Element | null>, { rootMargin = "0px", once = false } = {}) {
   const [inView, setInView] = useState(false);

   useEffect(() => {
      const el = ref.current;
      if (!el) return;
      const io = new IntersectionObserver(
         ([entry]) => {
            setInView(entry.isIntersecting);
            if (entry.isIntersecting && once) io.disconnect();
         },
         { rootMargin },
      );
      io.observe(el);
      return () => io.disconnect();
   }, [ref, rootMargin, once]);

   return inView;
}

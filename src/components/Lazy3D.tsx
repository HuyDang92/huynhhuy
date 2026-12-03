import { Component, lazy, Suspense, useCallback, useMemo, useRef, useState, type ComponentType, type ReactNode } from "react";
import { use3DEnabled, useIdleReady, useInView, useInteractionReady } from "../hooks/use3D";

export interface Scene3DProps {
   /** Called once the model has loaded and the first frame is drawn. */
   onReady: () => void;
   /** False while the canvas is off-screen: the scene should stop rendering. */
   active: boolean;
}

/** 3D is decoration: if its chunk fails to load (e.g. a stale tab after a redeploy) or WebGL
 *  is unavailable, render nothing and keep the poster instead of taking the whole page down. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
   state = { failed: false };
   static getDerivedStateFromError() {
      return { failed: true };
   }
   render() {
      return this.state.failed ? null : this.props.children;
   }
}

const Empty = () => null;

/** Wraps a dynamic import so a failed chunk download resolves to an empty component. */
export function safeLazy<P extends object>(load: () => Promise<{ default: ComponentType<P> }>) {
   return lazy(() => load().catch(() => ({ default: Empty as ComponentType<P> })));
}

export { SceneBoundary };

interface Props {
   load: () => Promise<{ default: ComponentType<Scene3DProps> }>;
   poster: string;
   posterAlt: string;
   className?: string;
   posterClassName?: string;
   /** How far before entering the viewport the scene starts downloading. */
   rootMargin?: string;
}

/**
 * Shows a static poster immediately and swaps in the 3D scene only when:
 * the device can afford it, the page has finished loading, and the section is near the viewport.
 * The scene's JS chunk and model are never downloaded otherwise.
 */
export default function Lazy3D({ load, poster, posterAlt, className = "", posterClassName = "object-contain", rootMargin = "200px" }: Props) {
   const ref = useRef<HTMLDivElement>(null);
   const enabled = use3DEnabled();
   const idle = useIdleReady();
   const interacted = useInteractionReady();
   const near = useInView(ref, { rootMargin, once: true });
   const visible = useInView(ref);
   const [ready, setReady] = useState(false);
   const Scene = useMemo(() => safeLazy(load), [load]);
   const onReady = useCallback(() => setReady(true), []);

   const mount = enabled && idle && interacted && near;

   return (
      <div ref={ref} className={`relative w-full h-full ${className}`}>
         <img
            src={poster}
            alt={posterAlt}
            decoding="async"
            className={`absolute inset-0 w-full h-full transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"} ${posterClassName}`}
         />
         {mount && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
               <SceneBoundary>
                  <Suspense fallback={null}>
                     <Scene onReady={onReady} active={visible} />
                  </Suspense>
               </SceneBoundary>
            </div>
         )}
      </div>
   );
}

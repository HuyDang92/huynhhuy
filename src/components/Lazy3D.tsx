import { lazy, Suspense, useCallback, useMemo, useRef, useState, type ComponentType } from "react";
import { use3DEnabled, useIdleReady, useInView, useInteractionReady } from "../hooks/use3D";

export interface Scene3DProps {
   /** Called once the model has loaded and the first frame is drawn. */
   onReady: () => void;
   /** False while the canvas is off-screen: the scene should stop rendering. */
   active: boolean;
}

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
   const Scene = useMemo(() => lazy(load), [load]);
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
               <Suspense fallback={null}>
                  <Scene onReady={onReady} active={visible} />
               </Suspense>
            </div>
         )}
      </div>
   );
}

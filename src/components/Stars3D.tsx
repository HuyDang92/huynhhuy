import { lazy, Suspense } from "react";
import { use3DEnabled, useIdleReady, useInteractionReady } from "../hooks/use3D";

const StarCanvas = lazy(() => import("./StarCanvas"));

/** Full-screen starfield: desktop only, mounted after the page is idle. */
export default function Stars3D() {
   const enabled = use3DEnabled();
   const idle = useIdleReady(1500);
   const interacted = useInteractionReady();
   if (!enabled || !idle || !interacted) return null;
   return (
      <Suspense fallback={null}>
         <StarCanvas />
      </Suspense>
   );
}

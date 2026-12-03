import { Suspense } from "react";
import { SceneBoundary, safeLazy } from "./Lazy3D";
import { use3DEnabled, useIdleReady, useInteractionReady } from "../hooks/use3D";

const StarCanvas = safeLazy(() => import("./StarCanvas"));

/** Full-screen starfield: desktop only, mounted after the page is idle. */
export default function Stars3D() {
   const enabled = use3DEnabled();
   const idle = useIdleReady(1500);
   const interacted = useInteractionReady();
   if (!enabled || !idle || !interacted) return null;
   return (
      <SceneBoundary>
         <Suspense fallback={null}>
            <StarCanvas />
         </Suspense>
      </SceneBoundary>
   );
}

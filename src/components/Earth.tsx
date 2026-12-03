import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import type { Scene3DProps } from "./Lazy3D";

const MODEL_URL = "/3Dmodal/earth.glb";

const EarthModel = ({ onReady }: { onReady: () => void }) => {
   const earth = useGLTF(MODEL_URL);
   useEffect(() => {
      const raf = requestAnimationFrame(onReady);
      return () => cancelAnimationFrame(raf);
   }, [onReady]);
   return <primitive object={earth.scene} scale={2.0} />;
};

const EarthCanvas = ({ onReady, active }: Scene3DProps) => (
   <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
   >
      <ambientLight intensity={2.5} />
      <directionalLight position={[10, 5, 10]} intensity={2} />
      <OrbitControls autoRotate enableZoom={false} enablePan={false} />
      <Suspense fallback={null}>
         <EarthModel onReady={onReady} />
      </Suspense>
   </Canvas>
);

export default EarthCanvas;

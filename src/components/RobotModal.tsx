import { useGLTF, OrbitControls, useAnimations, Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import type { Scene3DProps } from "./Lazy3D";

const MODEL_URL = "/3Dmodal/robot_playground.glb";

function Model({ onReady }: { onReady: () => void }) {
   const { scene, animations } = useGLTF(MODEL_URL);
   const { actions, names } = useAnimations(animations, scene);

   useEffect(() => {
      names.forEach((name) => actions[name]?.reset().fadeIn(0.5).play());
      const raf = requestAnimationFrame(onReady);
      return () => {
         cancelAnimationFrame(raf);
         names.forEach((name) => actions[name]?.fadeOut(0.5));
      };
   }, [actions, names, onReady]);

   return <primitive object={scene} scale={2.8} position={[0, -3.8, 0]} />;
}

export default function RobotModal({ onReady, active }: Scene3DProps) {
   return (
      <div className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing">
         <Canvas
            frameloop={active ? "always" : "never"}
            camera={{ position: [0, 2, 10], fov: 45 }}
            dpr={[1, 1.5]}
            gl={{ antialias: true, powerPreference: "high-performance" }}
         >
            <ambientLight intensity={1.2} />
            <hemisphereLight args={["#bfe9ff", "#2a1450", 1.2]} />
            <directionalLight position={[10, 10, 5]} intensity={2} />
            <directionalLight position={[-10, 10, -5]} intensity={0.8} />
            <Suspense fallback={null}>
               <Model onReady={onReady} />
            </Suspense>
            <Stars radius={80} depth={40} count={1500} factor={6} saturation={0.5} fade speed={1.5} />
            <OrbitControls
               enableZoom={false}
               enablePan={false}
               autoRotate
               autoRotateSpeed={0.5}
               maxPolarAngle={Math.PI / 2 + 0.1}
               minPolarAngle={Math.PI / 2 - 0.5}
            />
         </Canvas>
      </div>
   );
}

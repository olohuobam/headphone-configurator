"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  PresentationControls,
} from "@react-three/drei";
import HeadphoneModel from "./HeadphoneModel";

interface SceneProps {
  earcupColor: string;
  headbandColor: string;
  accentColor: string;
  roughness: number;
  metalness: number;
  autoRotate: boolean;
}

export default function Scene({
  earcupColor,
  headbandColor,
  accentColor,
  roughness,
  metalness,
  autoRotate,
}: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      style={{ background: "transparent", width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
      <directionalLight position={[-5, -5, -5]} intensity={0.5} />
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />
      <pointLight position={[0, -5, 0]} intensity={0.3} color="#4488ff" />

      <Environment preset="studio" />

      <ContactShadows
        position={[0, -1.8, 0]}
        opacity={0.6}
        scale={6}
        blur={2.5}
        far={4}
      />

      <Suspense fallback={null}>
        <PresentationControls
          global
          rotation={[0.1, 0, 0]}
          polar={[-Math.PI / 4, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
          config={{ mass: 2, tension: 400 }}
          snap={{ mass: 4, tension: 300 }}
        >
          <HeadphoneModel
            earcupColor={earcupColor}
            headbandColor={headbandColor}
            accentColor={accentColor}
            roughness={roughness}
            metalness={metalness}
            autoRotate={autoRotate}
          />
        </PresentationControls>
      </Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={3}
        maxDistance={8}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.5}
      />
    </Canvas>
  );
}
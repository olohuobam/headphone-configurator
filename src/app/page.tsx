"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import ConfigPanel from "@/components/ui/ConfigPanel";

const Scene = dynamic(() => import("@/components/3d/Scene"), { ssr: false });

export default function Home() {
  const [earcupColor, setEarcupColor] = useState("#1a1a1a");
  const [headbandColor, setHeadbandColor] = useState("#1a1a1a");
  const [accentColor, setAccentColor] = useState("#c0c0c0");
  const [roughness, setRoughness] = useState(1.0);
  const [metalness, setMetalness] = useState(0.0);
  const [autoRotate, setAutoRotate] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" }
      );
      gsap.fromTo(
        panelRef.current,
        { x: 60, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
      );
      gsap.fromTo(
        titleRef.current,
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power3.out" }
      );
    });

    return () => ctx.revert();
  }, []);

  const handleMaterialChange = (r: number, m: number) => {
    setRoughness(r);
    setMetalness(m);
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen w-full bg-[#0a0a0f] flex flex-col opacity-0"
    >
      {/* Top bar */}
      <div
        ref={titleRef}
        className="w-full px-6 py-4 flex items-center justify-between border-b border-white/5"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">3D</span>
          </div>
          <span className="text-white font-semibold tracking-tight">
            Headphone Configurator
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Built with</span>
          <span className="text-xs text-indigo-400 font-medium">
            Three.js · R3F · GSAP · Next.js
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* 3D Canvas */}
        <div className="flex-1 relative">
          <Scene
            earcupColor={earcupColor}
            headbandColor={headbandColor}
            accentColor={accentColor}
            roughness={roughness}
            metalness={metalness}
            autoRotate={autoRotate}
          />

          {/* Hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
            <span className="text-xs text-gray-400">
              🖱️ Drag to rotate · Scroll to zoom
            </span>
          </div>
        </div>

        {/* Config Panel */}
        <div
          ref={panelRef}
          className="w-72 border-l border-white/5 bg-white/[0.02] backdrop-blur-sm"
        >
          <ConfigPanel
            earcupColor={earcupColor}
            headbandColor={headbandColor}
            accentColor={accentColor}
            roughness={roughness}
            metalness={metalness}
            autoRotate={autoRotate}
            onEarcupChange={setEarcupColor}
            onHeadbandChange={setHeadbandColor}
            onAccentChange={setAccentColor}
            onMaterialChange={handleMaterialChange}
            onAutoRotateChange={setAutoRotate}
          />
        </div>
      </div>

      {/* Branding footer */}
      <div className="w-full px-6 py-3 border-t border-white/5 flex items-center justify-center">
        <span className="text-xs text-gray-600">
          Designed & Built by{" "}
          <span className="text-indigo-400 font-medium">Olohu Obam</span>
        </span>
      </div>
    </main>
  );
}
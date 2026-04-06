"use client";

import { useState } from "react";
import { headphoneColors, materials } from "@/lib/colors";

interface ConfigPanelProps {
  earcupColor: string;
  headbandColor: string;
  accentColor: string;
  roughness: number;
  metalness: number;
  autoRotate: boolean;
  onEarcupChange: (hex: string) => void;
  onHeadbandChange: (hex: string) => void;
  onAccentChange: (hex: string) => void;
  onMaterialChange: (roughness: number, metalness: number) => void;
  onAutoRotateChange: (val: boolean) => void;
}

export default function ConfigPanel({
  earcupColor,
  headbandColor,
  accentColor,
  roughness,
  metalness,
  autoRotate,
  onEarcupChange,
  onHeadbandChange,
  onAccentChange,
  onMaterialChange,
  onAutoRotateChange,
}: ConfigPanelProps) {
  const [activeTab, setActiveTab] = useState<"colors" | "materials">("colors");

  const activeMaterial = materials.find(
    (m) => m.roughness === roughness && m.metalness === metalness
  );

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4 overflow-y-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Studio <span className="text-indigo-400">Pro X</span>
        </h1>
        <p className="text-sm text-gray-400 mt-1">Customize your headphones</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-white/5 p-1 rounded-xl">
        {["colors", "materials"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as "colors" | "materials")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 capitalize ${
              activeTab === tab
                ? "bg-indigo-600 text-white shadow-lg"
                : "text-gray-400 hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Colors Tab */}
      {activeTab === "colors" && (
        <div className="flex flex-col gap-5">
          {/* Earcups */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Earcups
            </p>
            <div className="flex flex-wrap gap-2">
              {headphoneColors.earcup.map((color) => (
                <button
                  key={color.hex}
                  title={color.name}
                  onClick={() => onEarcupChange(color.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                    earcupColor === color.hex
                      ? "border-indigo-400 scale-110 shadow-lg shadow-indigo-500/30"
                      : "border-white/10"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {headphoneColors.earcup.find((c) => c.hex === earcupColor)?.name}
            </p>
          </div>

          {/* Headband */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Headband
            </p>
            <div className="flex flex-wrap gap-2">
              {headphoneColors.headband.map((color) => (
                <button
                  key={color.hex}
                  title={color.name}
                  onClick={() => onHeadbandChange(color.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                    headbandColor === color.hex
                      ? "border-indigo-400 scale-110 shadow-lg shadow-indigo-500/30"
                      : "border-white/10"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {headphoneColors.headband.find((c) => c.hex === headbandColor)?.name}
            </p>
          </div>

          {/* Accents */}
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Accent Ring
            </p>
            <div className="flex flex-wrap gap-2">
              {headphoneColors.accent.map((color) => (
                <button
                  key={color.hex}
                  title={color.name}
                  onClick={() => onAccentChange(color.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-200 hover:scale-110 ${
                    accentColor === color.hex
                      ? "border-indigo-400 scale-110 shadow-lg shadow-indigo-500/30"
                      : "border-white/10"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {headphoneColors.accent.find((c) => c.hex === accentColor)?.name}
            </p>
          </div>
        </div>
      )}

      {/* Materials Tab */}
      {activeTab === "materials" && (
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
            Surface Finish
          </p>
          {materials.map((mat) => (
            <button
              key={mat.name}
              onClick={() => onMaterialChange(mat.roughness, mat.metalness)}
              className={`w-full p-3 rounded-xl border text-left transition-all duration-200 ${
                activeMaterial?.name === mat.name
                  ? "border-indigo-500 bg-indigo-500/10 text-white"
                  : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20 hover:text-white"
              }`}
            >
              <p className="font-medium text-sm">{mat.name}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Roughness {mat.roughness} · Metalness {mat.metalness}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* Auto Rotate Toggle */}
      <div className="mt-auto flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
        <span className="text-sm text-gray-300">Auto Rotate</span>
        <button
          onClick={() => onAutoRotateChange(!autoRotate)}
          className={`w-12 h-6 rounded-full transition-all duration-300 relative ${
            autoRotate ? "bg-indigo-600" : "bg-white/10"
          }`}
        >
          <span
            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${
              autoRotate ? "left-7" : "left-1"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
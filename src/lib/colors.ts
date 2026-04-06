export const headphoneColors = {
  earcup: [
    { name: "Midnight Black", hex: "#1a1a1a" },
    { name: "Pearl White", hex: "#f5f5f0" },
    { name: "Navy Blue", hex: "#1b3a6b" },
    { name: "Crimson Red", hex: "#c0392b" },
    { name: "Forest Green", hex: "#1e5631" },
    { name: "Rose Gold", hex: "#b76e79" },
  ],
  headband: [
    { name: "Midnight Black", hex: "#1a1a1a" },
    { name: "Pearl White", hex: "#f5f5f0" },
    { name: "Navy Blue", hex: "#1b3a6b" },
    { name: "Crimson Red", hex: "#c0392b" },
    { name: "Forest Green", hex: "#1e5631" },
    { name: "Rose Gold", hex: "#b76e79" },
  ],
  accent: [
    { name: "Silver", hex: "#c0c0c0" },
    { name: "Gold", hex: "#ffd700" },
    { name: "Gunmetal", hex: "#2a3439" },
    { name: "Copper", hex: "#b87333" },
  ],
};

export const materials = [
  { name: "Matte", roughness: 1.0, metalness: 0.0 },
  { name: "Glossy", roughness: 0.1, metalness: 0.0 },
  { name: "Metallic", roughness: 0.3, metalness: 1.0 },
  { name: "Leather", roughness: 0.8, metalness: 0.0 },
];

export type ColorOption = { name: string; hex: string };
export type MaterialOption = { name: string; roughness: number; metalness: number };
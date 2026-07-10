// TS mirror of the brand palette for the WebGL shader (normalized 0..1 vec3).
// Keep in sync with app/globals.css @theme.

export const shaderColors = {
  bg: [0.047, 0.047, 0.055] as [number, number, number], // #0C0C0E
  accent: [1.0, 0.478, 0.239] as [number, number, number], // #FF7A3D
  accentStrong: [0.922, 0.329, 0.141] as [number, number, number], // #EB5424
  figma: [0.051, 0.6, 1.0] as [number, number, number], // #0D99FF
};

export const durations = {
  fast: 0.18,
  base: 0.24,
};

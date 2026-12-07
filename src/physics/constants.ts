export const PHYS = {
  R: 8.314462618, // J/(mol·K)
  kB: 1.380649e-23, // J/K
  NA: 6.02214076e23, // 1/mol
  eps0: 8.8541878128e-12, // F/m
  ke: 8.9875517923e9, // N·m²/C²
  mu0: 4 * Math.PI * 1e-7, // T·m/A
  c: 299792458, // m/s
  h: 6.62607015e-34, // J·s
  e: 1.602176634e-19, // C
  me: 9.1093837015e-31, // kg
  mp: 1.007276466621, // u
  mn: 1.00866491595, // u
  uToMeV: 931.49410242, // MeV/c²
  G: 6.6743e-11, // m³/(kg·s²)
  solarMass: 1.98847e30, // kg
  earthMass: 5.9722e24, // kg
  a0: 0.529177210903e-10, // m (Bohr radius)
} as const;

export function clamp(val: number, min: number, max: number): number {
  if (!Number.isFinite(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function safeDiv(num: number, den: number, fallback = 0): number {
  if (!Number.isFinite(num) || !Number.isFinite(den) || Math.abs(den) < 1e-18) {
    return fallback;
  }
  return num / den;
}

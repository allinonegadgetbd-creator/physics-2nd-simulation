import { clamp, safeDiv } from './constants';

export type InductionMode = 'magnet-coil' | 'generator' | 'transformer';

export interface InductionParams {
  mode: InductionMode;
  B_T: number; // 0.05 - 2.0 T
  coilTurns_N: number; // 10 - 500
  coilArea_cm2: number; // 10 - 200 cm²
  magnetSpeed_mps: number; // -5 to 5 m/s
  rodLength_m: number; // 0.1 - 2 m
  coilResistance_Ohm: number; // 1 - 50 Ohm
  selfInductance_mH: number; // 1 - 200 mH
  genAngularSpeed_radS: number; // 1 - 60 rad/s
  primaryV: number; // 10 - 400 V
  primaryTurns: number; // 50 - 1000
  secondaryTurns: number; // 50 - 2000
  primaryCurrent_A: number; // 0.5 - 20 A
  realMode: boolean; // copper/core loss toggle
}

export interface InductionResult {
  flux_mWb: number;
  dPhiDt_WbS: number;
  emf_V: number;
  inducedCurrent_A: number;
  motionalEmf_V: number;
  transformerVs_V: number;
  transformerIs_A: number;
  turnsRatio: number;
  efficiencyPct: number;
  waveform: Array<{ t_ms: number; flux_mWb: number; emf_V: number }>;
}

export function calculateInduction(params: InductionParams, tSec = 0): InductionResult {
  const B = clamp(params.B_T, 0.01, 5);
  const N = clamp(params.coilTurns_N, 1, 2000);
  const A = clamp(params.coilArea_cm2, 1, 1000) * 1e-4;
  const R = clamp(params.coilResistance_Ohm, 0.5, 500);
  const v = clamp(params.magnetSpeed_mps, -10, 10);
  const omega = clamp(params.genAngularSpeed_radS, 0.5, 200);

  let flux = B * A;
  let dPhiDt = 0;
  let emf = 0;

  if (params.mode === 'magnet-coil') {
    // Gaussian flux profile as magnet passes coil at velocity v
    const pos = Math.sin(tSec * Math.max(0.5, Math.abs(v))) * 0.8;
    const envelope = Math.exp(-pos * pos * 3);
    flux = B * A * envelope;
    // Derivative wrt t: d(envelope)/dt
    dPhiDt = -B * A * envelope * 6 * pos * v * 0.4;
    emf = -N * dPhiDt;
  } else if (params.mode === 'generator') {
    flux = B * A * Math.cos(omega * tSec);
    dPhiDt = -B * A * omega * Math.sin(omega * tSec);
    emf = N * B * A * omega * Math.sin(omega * tSec);
  } else {
    flux = B * A * Math.sin(2 * Math.PI * 50 * tSec);
    dPhiDt = B * A * 2 * Math.PI * 50 * Math.cos(2 * Math.PI * 50 * tSec);
    emf = -N * dPhiDt;
  }

  const inducedCurrent = safeDiv(emf, R, 0);
  const motionalEmf = B * clamp(params.rodLength_m, 0.05, 5) * Math.abs(v);

  const Np = clamp(params.primaryTurns, 10, 5000);
  const Ns = clamp(params.secondaryTurns, 10, 5000);
  const Vp = clamp(params.primaryV, 1, 1000);
  const Ip = clamp(params.primaryCurrent_A, 0.1, 100);
  const turnsRatio = Ns / Np;
  const lossFactor = params.realMode ? 0.91 : 1.0;
  const Vs = Vp * turnsRatio * (params.realMode ? 0.96 : 1);
  const Is = safeDiv(Vp * Ip * lossFactor, Vs, 0);

  const waveform: InductionResult['waveform'] = [];
  for (let i = 0; i <= 40; i++) {
    const tt = i * 0.005; // 0 to 200ms
    const f = B * A * Math.cos(omega * tt);
    const e = N * B * A * omega * Math.sin(omega * tt);
    waveform.push({
      t_ms: Number((tt * 1000).toFixed(0)),
      flux_mWb: Number((f * 1e3).toFixed(3)),
      emf_V: Number(e.toFixed(3)),
    });
  }

  return {
    flux_mWb: flux * 1e3,
    dPhiDt_WbS: dPhiDt,
    emf_V: emf,
    inducedCurrent_A: inducedCurrent,
    motionalEmf_V: motionalEmf,
    transformerVs_V: Vs,
    transformerIs_A: Is,
    turnsRatio,
    efficiencyPct: lossFactor * 100,
    waveform,
  };
}

export interface ACCircuitParams {
  V0_V: number; // peak voltage 10 - 311 V
  freq_Hz: number; // 10 - 200 Hz
  R_Ohm: number; // 5 - 200 Ohm
  L_mH: number; // 10 - 500 mH
  C_uF: number; // 5 - 500 uF (optional C toggle)
  includeCapacitor: boolean;
  windingR_Ohm: number; // real mode coil resistance
  realMode: boolean;
}

export interface ACCircuitResult {
  omega: number;
  Vrms: number;
  VrectAvg: number; // 0.637 * V0
  XL: number;
  XC: number;
  Z: number;
  I0: number;
  Irms: number;
  phaseDeg: number;
  powerFactor: number;
  P_avg: number;
  storedEnergyL_mJ: number;
  resonanceFreq_Hz: number;
  waveform: Array<{ deg: number; V: number; I_scaled: number }>;
  freqResponse: Array<{ freq: number; Z: number; XL: number; pf: number }>;
}

export function calculateACCircuit(params: ACCircuitParams): ACCircuitResult {
  const V0 = clamp(params.V0_V, 1, 500);
  const f = clamp(params.freq_Hz, 1, 1000);
  const omega = 2 * Math.PI * f;
  const R_total = clamp(params.R_Ohm, 1, 1000) + (params.realMode ? clamp(params.windingR_Ohm, 0, 100) : 0);
  const L = clamp(params.L_mH, 1, 2000) * 1e-3;
  const C = clamp(params.C_uF, 1, 2000) * 1e-6;

  const XL = omega * L;
  const XC = params.includeCapacitor ? safeDiv(1, omega * C, 0) : 0;
  const netX = XL - XC;
  const Z = Math.hypot(R_total, netX);

  const Vrms = V0 / Math.SQRT2;
  const VrectAvg = (2 * V0) / Math.PI; // ~0.6366 * V0
  const I0 = safeDiv(V0, Z, 0);
  const Irms = I0 / Math.SQRT2;
  const phaseRad = Math.atan2(netX, R_total);
  const phaseDeg = (phaseRad * 180) / Math.PI;
  const powerFactor = Math.cos(phaseRad);
  const P_avg = Vrms * Irms * powerFactor;
  const storedEnergyL_mJ = 0.5 * L * Irms * Irms * 1e3;
  const resonanceFreq_Hz = params.includeCapacitor ? safeDiv(1, 2 * Math.PI * Math.sqrt(L * C), 0) : 0;

  const scaleFactor = I0 > 0 ? (V0 * 0.65) / I0 : 1;
  const waveform: ACCircuitResult['waveform'] = [];
  for (let deg = 0; deg <= 360; deg += 10) {
    const rad = (deg * Math.PI) / 180;
    const vInst = V0 * Math.sin(rad);
    const iInst = I0 * Math.sin(rad - phaseRad);
    waveform.push({
      deg,
      V: Number(vInst.toFixed(2)),
      I_scaled: Number((iInst * scaleFactor).toFixed(2)),
    });
  }

  const freqResponse: ACCircuitResult['freqResponse'] = [];
  for (let fq = 10; fq <= 200; fq += 10) {
    const w = 2 * Math.PI * fq;
    const xl = w * L;
    const xc = params.includeCapacitor ? safeDiv(1, w * C, 0) : 0;
    const z = Math.hypot(R_total, xl - xc);
    const pf = safeDiv(R_total, z, 1);
    freqResponse.push({
      freq: fq,
      Z: Number(z.toFixed(2)),
      XL: Number(xl.toFixed(2)),
      pf: Number(pf.toFixed(3)),
    });
  }

  return {
    omega,
    Vrms,
    VrectAvg,
    XL,
    XC,
    Z,
    I0,
    Irms,
    phaseDeg,
    powerFactor,
    P_avg,
    storedEnergyL_mJ,
    resonanceFreq_Hz,
    waveform,
    freqResponse,
  };
}

import { clamp, safeDiv } from './constants';

export type OpticsBenchMode = 'refraction' | 'lens-mirror' | 'prism';
export type OpticalElement = 'convex-lens' | 'concave-lens' | 'concave-mirror' | 'convex-mirror';

export interface OpticsParams {
  mode: OpticsBenchMode;
  n1: number; // 1.0 to 2.5
  n2: number; // 1.0 to 2.5
  incidenceDeg: number; // 0 to 89 deg
  element: OpticalElement;
  focalLengthAbs_cm: number; // 5 to 40 cm
  objectDistance_cm: number; // 5 to 80 cm (positive magnitude u)
  objectHeight_cm: number; // 1 to 10 cm
  prismAngleDeg: number; // 30 to 75 deg
  prismN: number; // 1.3 to 1.9
  lensR1_cm: number;
  lensR2_cm: number;
}

export interface OpticsResult {
  refractionDeg: number | null; // null if TIR occurs
  isTIR: boolean;
  criticalAngleDeg: number | null;
  signedF_cm: number;
  imageDistance_cm: number; // v
  magnification: number;
  imageHeight_cm: number;
  powerDiopter: number;
  isVirtual: boolean;
  isInverted: boolean;
  prismExitAngleDeg: number | null;
  prismDeviationDeg: number | null;
  prismMinDeviationDeg: number;
  lensMakerPowerD: number;
  curveData: Array<{ x: number; y: number }>;
}

export function calculateOptics(params: OpticsParams): OpticsResult {
  const n1 = clamp(params.n1, 1, 3);
  const n2 = clamp(params.n2, 1, 3);
  const iRad = (clamp(params.incidenceDeg, 0, 89) * Math.PI) / 180;
  const sinR = (n1 / n2) * Math.sin(iRad);
  const criticalAngleDeg = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null;
  const isTIR = sinR > 1;
  const refractionDeg = isTIR ? null : (Math.asin(sinR) * 180) / Math.PI;

  // Real-is-positive sign convention (as commonly taught alongside 1/f = 1/v + 1/u):
  // u > 0 for real object, f > 0 for converging (convex lens / concave mirror), f < 0 for diverging.
  const isConverging = params.element === 'convex-lens' || params.element === 'concave-mirror';
  const f = (isConverging ? 1 : -1) * clamp(params.focalLengthAbs_cm, 5, 50);
  const u = clamp(params.objectDistance_cm, 2, 100);
  const ho = clamp(params.objectHeight_cm, 0.5, 15);

  const invV = 1 / f - 1 / u;
  const v = Math.abs(invV) < 1e-6 ? 9999 : 1 / invV;
  const magnification = -v / u; // negative means inverted real image
  const imageHeight = Math.abs(magnification) * ho;
  const isVirtual = v < 0;
  const isInverted = magnification < 0;
  const powerDiopter = safeDiv(100, f, 0);

  // Lens maker check
  const R1 = clamp(params.lensR1_cm, 5, 100);
  const R2 = -clamp(params.lensR2_cm, 5, 100);
  const lensMakerPowerD = (clamp(params.prismN, 1.1, 2.5) - 1) * (100 / R1 - 100 / R2);

  // Prism calculations
  const A = clamp(params.prismAngleDeg, 20, 80);
  const nP = clamp(params.prismN, 1.1, 2.4);
  const sinR1 = Math.sin(iRad) / nP;
  const r1Deg = (Math.asin(clamp(sinR1, -1, 1)) * 180) / Math.PI;
  const r2Deg = A - r1Deg;
  const sinI2 = nP * Math.sin((r2Deg * Math.PI) / 180);
  const prismExitAngleDeg = Math.abs(sinI2) <= 1 ? (Math.asin(sinI2) * 180) / Math.PI : null;
  const prismDeviationDeg =
    prismExitAngleDeg !== null ? params.incidenceDeg + prismExitAngleDeg - A : null;
  const prismMinDeviationDeg =
    ((2 * Math.asin(clamp(nP * Math.sin(((A / 2) * Math.PI) / 180), -1, 1)) * 180) / Math.PI) - A;

  const curveData: Array<{ x: number; y: number }> = [];
  if (params.mode === 'prism') {
    for (let inc = 20; inc <= 85; inc += 5) {
      const sr1 = Math.sin((inc * Math.PI) / 180) / nP;
      const rr1 = (Math.asin(clamp(sr1, -1, 1)) * 180) / Math.PI;
      const rr2 = A - rr1;
      const si2 = nP * Math.sin((rr2 * Math.PI) / 180);
      if (Math.abs(si2) <= 1) {
        const i2 = (Math.asin(si2) * 180) / Math.PI;
        curveData.push({ x: inc, y: Number((inc + i2 - A).toFixed(2)) });
      }
    }
  } else {
    for (let uVal = 10; uVal <= 80; uVal += 5) {
      const iv = 1 / f - 1 / uVal;
      if (Math.abs(iv) > 0.005) {
        const vv = 1 / iv;
        if (Math.abs(vv) < 150) {
          curveData.push({ x: uVal, y: Number(vv.toFixed(2)) });
        }
      }
    }
  }

  return {
    refractionDeg,
    isTIR,
    criticalAngleDeg,
    signedF_cm: f,
    imageDistance_cm: v,
    magnification,
    imageHeight_cm: imageHeight,
    powerDiopter,
    isVirtual,
    isInverted,
    prismExitAngleDeg,
    prismDeviationDeg,
    prismMinDeviationDeg,
    lensMakerPowerD,
    curveData,
  };
}

export interface WaveOpticsParams {
  mode: 'wave' | 'double-slit' | 'single-slit';
  frequency_Hz: number; // 0.5 - 5 Hz (mechanical wave)
  wavelength_m: number; // 0.5 - 4 m (mechanical wave)
  amplitude_m: number; // 0.2 - 1.5 m
  lightWavelength_nm: number; // 400 - 700 nm
  slitSeparation_mm: number; // 0.1 - 1.5 mm
  slitWidth_mm: number; // 0.02 - 0.5 mm
  screenDist_m: number; // 0.5 - 4 m
  phaseDiffDeg: number; // 0 - 360 deg
}

export interface WaveOpticsResult {
  waveSpeed_mps: number;
  period_s: number;
  fringeWidth_mm: number;
  firstDiffractionMin_mm: number;
  pathDiff_nm: number;
  intensityPattern: Array<{ y_mm: number; intensity: number }>;
  waveSnapshot: Array<{ x: number; y1: number; y2: number; ySum: number }>;
}

export function calculateWaveOptics(params: WaveOpticsParams, tSec = 0): WaveOpticsResult {
  const f = clamp(params.frequency_Hz, 0.2, 10);
  const lam = clamp(params.wavelength_m, 0.2, 10);
  const amp = clamp(params.amplitude_m, 0.1, 3);
  const v = f * lam;
  const period_s = 1 / f;

  const lamLight = clamp(params.lightWavelength_nm, 380, 750) * 1e-9;
  const d = clamp(params.slitSeparation_mm, 0.05, 3) * 1e-3;
  const a = clamp(params.slitWidth_mm, 0.01, 1) * 1e-3;
  const D = clamp(params.screenDist_m, 0.2, 6);
  const extraPhase = (clamp(params.phaseDiffDeg, 0, 360) * Math.PI) / 180;

  const fringeWidth_mm = ((lamLight * D) / d) * 1e3;
  const firstDiffractionMin_mm = ((lamLight * D) / a) * 1e3;
  const pathDiff_nm = (extraPhase / (2 * Math.PI)) * params.lightWavelength_nm;

  const intensityPattern: WaveOpticsResult['intensityPattern'] = [];
  for (let yMm = -15; yMm <= 15; yMm += 0.5) {
    const y = yMm * 1e-3;
    const sinTheta = y / Math.hypot(y, D);
    let intensity = 1;
    if (params.mode === 'single-slit') {
      const beta = (Math.PI * a * sinTheta) / lamLight;
      intensity = Math.abs(beta) < 1e-5 ? 1 : (Math.sin(beta) / beta) ** 2;
    } else {
      const phi = (2 * Math.PI * d * sinTheta) / lamLight + extraPhase;
      const beta = (Math.PI * a * sinTheta) / lamLight;
      const env = Math.abs(beta) < 1e-5 ? 1 : (Math.sin(beta) / beta) ** 2;
      intensity = Math.cos(phi / 2) ** 2 * env;
    }
    intensityPattern.push({ y_mm: Number(yMm.toFixed(1)), intensity: Number(intensity.toFixed(4)) });
  }

  const waveSnapshot: WaveOpticsResult['waveSnapshot'] = [];
  for (let x = 0; x <= 10; x += 0.25) {
    const y1 = amp * Math.sin((2 * Math.PI * (v * tSec - x)) / lam);
    const y2 = amp * Math.sin((2 * Math.PI * (v * tSec - x)) / lam + extraPhase);
    waveSnapshot.push({
      x: Number(x.toFixed(2)),
      y1: Number(y1.toFixed(3)),
      y2: Number(y2.toFixed(3)),
      ySum: Number((y1 + y2).toFixed(3)),
    });
  }

  return {
    waveSpeed_mps: v,
    period_s,
    fringeWidth_mm,
    firstDiffractionMin_mm,
    pathDiff_nm,
    intensityPattern,
    waveSnapshot,
  };
}

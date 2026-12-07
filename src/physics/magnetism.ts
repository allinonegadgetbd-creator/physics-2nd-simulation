import { PHYS, clamp, safeDiv } from './constants';

export type MagneticSourceType = 'wire' | 'coil' | 'solenoid';

export interface MagneticFieldParams {
  sourceType: MagneticSourceType;
  current_A: number; // 0.5 - 20 A
  distance_cm: number; // 1 - 20 cm (wire r or coil radius R)
  turns_N: number; // 1 - 200
  solenoidLength_cm: number; // 10 - 100 cm
  particleCharge_uC: number; // -50 to +50 uC (non-zero)
  particleMass_mg: number; // 0.1 - 10 mg (scaled visualization mass)
  particleSpeed_mps: number; // 10 - 500 m/s
  angleDeg: number; // 0 - 180 deg
  wireLength_m: number; // 0.1 - 2 m
  hallThickness_mm: number; // 0.2 - 5 mm
  carrierDensity_1e28: number; // 1 - 10 (× 10^28 m^-3)
}

export interface MagneticFieldResult {
  B_mT: number;
  B_T: number;
  lorentzForce_uN: number;
  wireForce_mN: number;
  cyclotronRadius_m: number;
  angularVelocity_radS: number;
  coilTorque_mNm: number;
  hallVoltage_uV: number;
  bVsDistanceCurve: Array<{ r_cm: number; B_uT: number }>;
  forceVsAngleCurve: Array<{ angle: number; F_uN: number }>;
}

export function calculateMagneticFieldLab(params: MagneticFieldParams): MagneticFieldResult {
  const I = clamp(params.current_A, 0.1, 50);
  const r_m = clamp(params.distance_cm, 0.5, 50) * 1e-2;
  const N = clamp(params.turns_N, 1, 500);
  const solL = clamp(params.solenoidLength_cm, 5, 200) * 1e-2;

  let B = 0;
  if (params.sourceType === 'wire') {
    B = (PHYS.mu0 * I) / (2 * Math.PI * r_m);
  } else if (params.sourceType === 'coil') {
    B = (PHYS.mu0 * N * I) / (2 * r_m);
  } else {
    const n = N / solL;
    B = PHYS.mu0 * n * I;
  }

  const q = Math.abs(params.particleCharge_uC) * 1e-6;
  const m = clamp(params.particleMass_mg, 0.05, 100) * 1e-6;
  const v = clamp(params.particleSpeed_mps, 1, 2000);
  const theta = (clamp(params.angleDeg, 0, 180) * Math.PI) / 180;
  const sinT = Math.sin(theta);

  const lorentzForce = q * v * B * sinT;
  const wireL = clamp(params.wireLength_m, 0.05, 5);
  const wireForce = B * I * wireL * sinT;

  const vPerp = v * sinT;
  const cyclotronRadius = q > 1e-12 && B > 1e-12 ? (m * vPerp) / (q * B) : 0;
  const angularVelocity = safeDiv(q * B, m, 0);

  const coilArea = Math.PI * r_m * r_m;
  const coilTorque = N * I * coilArea * B * sinT;

  const t_m = clamp(params.hallThickness_mm, 0.1, 10) * 1e-3;
  const n_carriers = clamp(params.carrierDensity_1e28, 0.5, 20) * 1e28;
  const hallVoltage = safeDiv(B * I, n_carriers * PHYS.e * t_m, 0);

  const bVsDistanceCurve: MagneticFieldResult['bVsDistanceCurve'] = [];
  for (let d = 1; d <= 20; d++) {
    const d_m = d * 1e-2;
    const bVal =
      params.sourceType === 'wire'
        ? (PHYS.mu0 * I) / (2 * Math.PI * d_m)
        : params.sourceType === 'coil'
          ? (PHYS.mu0 * N * I) / (2 * d_m)
          : B;
    bVsDistanceCurve.push({ r_cm: d, B_uT: Number((bVal * 1e6).toFixed(2)) });
  }

  const forceVsAngleCurve: MagneticFieldResult['forceVsAngleCurve'] = [];
  for (let a = 0; a <= 180; a += 15) {
    const f = q * v * B * Math.sin((a * Math.PI) / 180);
    forceVsAngleCurve.push({ angle: a, F_uN: Number((f * 1e6).toFixed(3)) });
  }

  return {
    B_mT: B * 1e3,
    B_T: B,
    lorentzForce_uN: lorentzForce * 1e6,
    wireForce_mN: wireForce * 1e3,
    cyclotronRadius_m: cyclotronRadius,
    angularVelocity_radS: angularVelocity,
    coilTorque_mNm: coilTorque * 1e3,
    hallVoltage_uV: hallVoltage * 1e6,
    bVsDistanceCurve,
    forceVsAngleCurve,
  };
}

export interface FluxDipoleParams {
  H_Am: number; // 100 - 5000 A/m
  mu_r: number; // relative permeability (1 - 500)
  area_cm2: number; // 10 - 500 cm²
  thetaDeg: number; // 0 - 180 deg
  dipoleMoment_Am2: number; // 0.1 - 10 A·m²
}

export interface FluxDipoleResult {
  B_mT: number;
  flux_mWb: number;
  torque_mNm: number;
  potentialEnergy_mJ: number;
  fluxVsTheta: Array<{ theta: number; flux_mWb: number; torque_mNm: number }>;
}

export function calculateFluxDipole(params: FluxDipoleParams): FluxDipoleResult {
  const H = clamp(params.H_Am, 10, 20000);
  const mu_r = clamp(params.mu_r, 1, 2000);
  const A = clamp(params.area_cm2, 1, 1000) * 1e-4;
  const rad = (clamp(params.thetaDeg, 0, 180) * Math.PI) / 180;
  const m = clamp(params.dipoleMoment_Am2, 0.05, 50);

  const B = PHYS.mu0 * mu_r * H;
  const flux = B * A * Math.cos(rad);
  const torque = m * B * Math.sin(rad);
  const potentialEnergy = -m * B * Math.cos(rad);

  const fluxVsTheta: FluxDipoleResult['fluxVsTheta'] = [];
  for (let deg = 0; deg <= 180; deg += 15) {
    const r = (deg * Math.PI) / 180;
    fluxVsTheta.push({
      theta: deg,
      flux_mWb: Number((B * A * Math.cos(r) * 1e3).toFixed(3)),
      torque_mNm: Number((m * B * Math.sin(r) * 1e3).toFixed(3)),
    });
  }

  return {
    B_mT: B * 1e3,
    flux_mWb: flux * 1e3,
    torque_mNm: torque * 1e3,
    potentialEnergy_mJ: potentialEnergy * 1e3,
    fluxVsTheta,
  };
}

import { PHYS, clamp, safeDiv } from './constants';

export interface RelativityParams {
  beta: number; // v/c (0 to 0.995)
  properLength_m: number; // L0
  properTime_s: number; // dt0
  restMass_kg: number; // m0
}

export interface RelativityResult {
  beta: number;
  gamma: number;
  dilatedTime_s: number;
  contractedLength_m: number;
  restEnergy_PJ: number;
  totalEnergy_PJ: number;
  kineticEnergy_PJ: number;
  momentum_rel: number;
  gammaCurve: Array<{ beta: number; gamma: number; contractedPct: number }>;
}

export function calculateRelativity(params: RelativityParams): RelativityResult {
  const beta = clamp(params.beta, 0, 0.995);
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const L0 = clamp(params.properLength_m, 1, 1000);
  const dt0 = clamp(params.properTime_s, 0.1, 1000);
  const m0 = clamp(params.restMass_kg, 0.1, 1000);

  const restEnergy_J = m0 * PHYS.c * PHYS.c;
  const totalEnergy_J = gamma * restEnergy_J;
  const kineticEnergy_J = (gamma - 1) * restEnergy_J;
  const momentum_rel = gamma * m0 * beta * PHYS.c;

  const gammaCurve: RelativityResult['gammaCurve'] = [];
  for (let b = 0; b <= 0.98; b += 0.07) {
    const g = 1 / Math.sqrt(1 - b * b);
    gammaCurve.push({
      beta: Number(b.toFixed(2)),
      gamma: Number(g.toFixed(2)),
      contractedPct: Number(((1 / g) * 100).toFixed(1)),
    });
  }

  return {
    beta,
    gamma,
    dilatedTime_s: gamma * dt0,
    contractedLength_m: L0 / gamma,
    restEnergy_PJ: restEnergy_J / 1e15,
    totalEnergy_PJ: totalEnergy_J / 1e15,
    kineticEnergy_PJ: kineticEnergy_J / 1e15,
    momentum_rel,
    gammaCurve,
  };
}

export interface QuantumParams {
  wavelength_nm: number; // 150 - 800 nm
  workFunction_eV: number; // 1.5 - 6.0 eV
  intensityPct: number; // 10 - 100 %
  collectorVoltage_V: number; // -5 to +5 V
  electronKE_eV: number; // 1 - 500 eV (for de Broglie)
  comptonLambda_pm: number; // 10 - 200 pm
  comptonAngleDeg: number; // 0 - 180 deg
}

export interface QuantumResult {
  frequency_THz: number;
  photonEnergy_eV: number;
  thresholdFreq_THz: number;
  isEmitting: boolean;
  kMax_eV: number;
  stoppingPotential_V: number;
  photocurrent_mA: number;
  deBroglie_pm: number;
  comptonShift_pm: number;
  comptonFinalLambda_pm: number;
  kMaxVsFreqCurve: Array<{ freq_THz: number; kMax_eV: number }>;
  comptonCurve: Array<{ angle: number; shift_pm: number }>;
}

export function calculateQuantum(params: QuantumParams): QuantumResult {
  const lam_m = clamp(params.wavelength_nm, 100, 1200) * 1e-9;
  const freq = PHYS.c / lam_m;
  const photonE_eV = (PHYS.h * freq) / PHYS.e;
  const phi_eV = clamp(params.workFunction_eV, 0.5, 8);
  const thresholdFreq = (phi_eV * PHYS.e) / PHYS.h;
  const isEmitting = photonE_eV > phi_eV;
  const kMax_eV = isEmitting ? photonE_eV - phi_eV : 0;
  const stoppingPotential_V = kMax_eV;

  const vColl = clamp(params.collectorVoltage_V, -10, 10);
  let photocurrent_mA = 0;
  if (isEmitting && vColl > -stoppingPotential_V) {
    const satCurrent = (clamp(params.intensityPct, 0, 100) / 100) * 12;
    const ramp = clamp((vColl + stoppingPotential_V) / (stoppingPotential_V + 1.5), 0, 1);
    photocurrent_mA = satCurrent * Math.sqrt(ramp);
  }

  const ke_J = clamp(params.electronKE_eV, 0.5, 5000) * PHYS.e;
  const p_electron = Math.sqrt(2 * PHYS.me * ke_J);
  const deBroglie_pm = (PHYS.h / p_electron) * 1e12;

  const comptonC_pm = (PHYS.h / (PHYS.me * PHYS.c)) * 1e12; // ~2.426 pm
  const angleRad = (clamp(params.comptonAngleDeg, 0, 180) * Math.PI) / 180;
  const comptonShift_pm = comptonC_pm * (1 - Math.cos(angleRad));
  const comptonFinalLambda_pm = clamp(params.comptonLambda_pm, 1, 500) + comptonShift_pm;

  const kMaxVsFreqCurve: QuantumResult['kMaxVsFreqCurve'] = [];
  for (let fTHz = 300; fTHz <= 1600; fTHz += 100) {
    const eV = (PHYS.h * fTHz * 1e12) / PHYS.e;
    kMaxVsFreqCurve.push({ freq_THz: fTHz, kMax_eV: Number(Math.max(0, eV - phi_eV).toFixed(2)) });
  }

  const comptonCurve: QuantumResult['comptonCurve'] = [];
  for (let a = 0; a <= 180; a += 15) {
    comptonCurve.push({
      angle: a,
      shift_pm: Number((comptonC_pm * (1 - Math.cos((a * Math.PI) / 180))).toFixed(3)),
    });
  }

  return {
    frequency_THz: freq / 1e12,
    photonEnergy_eV: photonE_eV,
    thresholdFreq_THz: thresholdFreq / 1e12,
    isEmitting,
    kMax_eV,
    stoppingPotential_V,
    photocurrent_mA,
    deBroglie_pm,
    comptonShift_pm,
    comptonFinalLambda_pm,
    kMaxVsFreqCurve,
    comptonCurve,
  };
}

export interface BohrParams {
  Z: number; // 1 (H), 2 (He+), 3 (Li2+)
  nInitial: number; // 1..6
  nFinal: number; // 1..6
}

export interface BohrResult {
  rInitial_pm: number;
  rFinal_pm: number;
  eInitial_eV: number;
  eFinal_eV: number;
  deltaE_eV: number;
  isEmission: boolean;
  photonFreq_THz: number;
  photonWavelength_nm: number;
  seriesName: string;
  levels: Array<{ n: number; energy_eV: number; radius_pm: number }>;
}

export function calculateBohr(params: BohrParams): BohrResult {
  const Z = clamp(Math.round(params.Z), 1, 4);
  const ni = clamp(Math.round(params.nInitial), 1, 6);
  const nf = clamp(Math.round(params.nFinal), 1, 6);

  const rInitial_pm = ((ni * ni * PHYS.a0) / Z) * 1e12;
  const rFinal_pm = ((nf * nf * PHYS.a0) / Z) * 1e12;
  const eInitial_eV = (-13.6 * Z * Z) / (ni * ni);
  const eFinal_eV = (-13.6 * Z * Z) / (nf * nf);
  const deltaE_eV = Math.abs(eInitial_eV - eFinal_eV);
  const isEmission = ni > nf;

  const deltaE_J = deltaE_eV * PHYS.e;
  const photonFreq_THz = deltaE_J > 0 ? deltaE_J / PHYS.h / 1e12 : 0;
  const photonWavelength_nm = deltaE_J > 0 ? ((PHYS.h * PHYS.c) / deltaE_J) * 1e9 : 0;

  const lower = Math.min(ni, nf);
  const seriesName =
    ni === nf
      ? 'No transition'
      : lower === 1
        ? 'Lyman (UV)'
        : lower === 2
          ? 'Balmer (Visible)'
          : lower === 3
            ? 'Paschen (IR)'
            : 'Brackett/Pfund (IR)';

  const levels = [1, 2, 3, 4, 5, 6].map((n) => ({
    n,
    energy_eV: Number(((-13.6 * Z * Z) / (n * n)).toFixed(2)),
    radius_pm: Number((((n * n * PHYS.a0) / Z) * 1e12).toFixed(1)),
  }));

  return {
    rInitial_pm,
    rFinal_pm,
    eInitial_eV,
    eFinal_eV,
    deltaE_eV,
    isEmission,
    photonFreq_THz,
    photonWavelength_nm,
    seriesName,
    levels,
  };
}

export interface NuclearParams {
  N0: number; // 50 - 500
  halfLife_s: number; // 1 - 60 s
  time_s: number; // 0 - 120 s
  Z_protons: number; // 1 - 92
  A_massNumber: number; // 2 - 238
  actualMass_u: number; // atomic mass in u
}

export interface NuclearResult {
  lambda: number; // 1/s
  meanLife_s: number;
  remainingN: number;
  decayedN: number;
  activity_Bq: number;
  massDefect_u: number;
  bindingEnergy_MeV: number;
  bePerNucleon_MeV: number;
  decayCurve: Array<{ t: number; N: number; activity: number }>;
}

export function calculateNuclear(params: NuclearParams): NuclearResult {
  const N0 = clamp(params.N0, 10, 2000);
  const halfLife = clamp(params.halfLife_s, 0.5, 500);
  const t = clamp(params.time_s, 0, 500);
  const lambda = Math.LN2 / halfLife;
  const meanLife = 1 / lambda;
  const remainingN = N0 * Math.exp(-lambda * t);
  const decayedN = N0 - remainingN;
  const activity_Bq = lambda * remainingN;

  const Z = clamp(Math.round(params.Z_protons), 1, 118);
  const A = Math.max(Z, Math.round(params.A_massNumber));
  const N_neutrons = A - Z;
  const constituentMass = Z * PHYS.mp + N_neutrons * PHYS.mn;
  const massDefect_u = Math.max(0, constituentMass - params.actualMass_u);
  const bindingEnergy_MeV = massDefect_u * PHYS.uToMeV;
  const bePerNucleon_MeV = safeDiv(bindingEnergy_MeV, A, 0);

  const decayCurve: NuclearResult['decayCurve'] = [];
  const maxT = Math.max(halfLife * 4, 20);
  for (let i = 0; i <= 24; i++) {
    const tt = (i / 24) * maxT;
    const nVal = N0 * Math.exp(-lambda * tt);
    decayCurve.push({
      t: Number(tt.toFixed(1)),
      N: Number(nVal.toFixed(1)),
      activity: Number((lambda * nVal).toFixed(2)),
    });
  }

  return {
    lambda,
    meanLife_s: meanLife,
    remainingN,
    decayedN,
    activity_Bq,
    massDefect_u,
    bindingEnergy_MeV,
    bePerNucleon_MeV,
    decayCurve,
  };
}

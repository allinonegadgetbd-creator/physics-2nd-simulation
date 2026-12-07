import { PHYS, clamp, safeDiv } from './constants';

export type ThermoProcess = 'isothermal' | 'isobaric' | 'isochoric' | 'adiabatic';

export interface ThermoParams {
  process: ThermoProcess;
  moles: number; // mol (0.1 - 5)
  P1: number; // kPa (50 - 500)
  V1: number; // L (1 - 20)
  V2: number; // L (1 - 30)
  gamma: number; // 1.67 monatomic, 1.4 diatomic
  T_hot: number; // K (350 - 1200)
  T_cold: number; // K (150 - 600)
  realMode: boolean; // toggles heat loss factor
  heatLossFraction: number; // 0 to 0.35
}

export interface ThermoResult {
  T1: number; // K
  P2: number; // kPa
  T2: number; // K
  work: number; // J
  deltaU: number; // J
  deltaQ: number; // J
  avgKineticEnergyPerMolecule: number; // J
  carnotEfficiency: number; // 0..1
  effectiveEfficiency: number; // 0..1
  Q_in_engine: number; // J (normalized per 1000 J cycle)
  W_engine: number; // J
  Q_out_engine: number; // J
  pvCurve: Array<{ V: number; P: number; T: number }>;
}

export function convertTemperature(celsius: number) {
  const C = clamp(celsius, -273.15, 5000);
  const K = C + 273.15;
  const F = (C * 9) / 5 + 32;
  return { C, F, K };
}

export function calculateThermodynamics(params: ThermoParams): ThermoResult {
  const n = clamp(params.moles, 0.1, 10);
  const P1_Pa = clamp(params.P1, 10, 1000) * 1000;
  const V1_m3 = clamp(params.V1, 0.5, 50) * 1e-3;
  const V2_m3 =
    params.process === 'isochoric' ? V1_m3 : clamp(params.V2, 0.5, 50) * 1e-3;
  const gamma = clamp(params.gamma, 1.1, 1.67);
  const Cv = PHYS.R / (gamma - 1);

  const T1 = safeDiv(P1_Pa * V1_m3, n * PHYS.R, 300);

  let P2_Pa = P1_Pa;
  let T2 = T1;
  let work = 0;

  if (params.process === 'isothermal') {
    T2 = T1;
    P2_Pa = safeDiv(P1_Pa * V1_m3, V2_m3, P1_Pa);
    work = n * PHYS.R * T1 * Math.log(safeDiv(V2_m3, V1_m3, 1));
  } else if (params.process === 'isobaric') {
    P2_Pa = P1_Pa;
    T2 = T1 * safeDiv(V2_m3, V1_m3, 1);
    work = P1_Pa * (V2_m3 - V1_m3);
  } else if (params.process === 'isochoric') {
    // Allow T2 to rise/fall via ratio of slider V2/V1 used as pressure multiplier when isochoric
    const pressureFactor = clamp(params.V2 / params.V1, 0.25, 3);
    P2_Pa = P1_Pa * pressureFactor;
    T2 = T1 * pressureFactor;
    work = 0;
  } else {
    // adiabatic: P1*V1^gamma = P2*V2^gamma
    P2_Pa = P1_Pa * Math.pow(safeDiv(V1_m3, V2_m3, 1), gamma);
    T2 = T1 * Math.pow(safeDiv(V1_m3, V2_m3, 1), gamma - 1);
    work = safeDiv(P1_Pa * V1_m3 - P2_Pa * V2_m3, gamma - 1, 0);
  }

  const deltaU = n * Cv * (T2 - T1);
  const idealDeltaQ = deltaU + work;
  const lossFactor = params.realMode ? 1 + clamp(params.heatLossFraction, 0, 0.4) : 1;
  const deltaQ = idealDeltaQ * lossFactor;

  const avgKE = 1.5 * PHYS.kB * T2;

  const Th = clamp(params.T_hot, 200, 2500);
  const Tc = clamp(params.T_cold, 50, Th - 10);
  const carnotEfficiency = clamp(1 - Tc / Th, 0, 0.99);
  const effectiveEfficiency = params.realMode
    ? carnotEfficiency * (1 - clamp(params.heatLossFraction, 0, 0.4))
    : carnotEfficiency;

  const Q_in_engine = 1000;
  const W_engine = Q_in_engine * effectiveEfficiency;
  const Q_out_engine = Q_in_engine - W_engine;

  const pvCurve: Array<{ V: number; P: number; T: number }> = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    if (params.process === 'isochoric') {
      const pCurr = (P1_Pa + frac * (P2_Pa - P1_Pa)) / 1000;
      const tCurr = T1 + frac * (T2 - T1);
      pvCurve.push({ V: Number((V1_m3 * 1000).toFixed(2)), P: Number(pCurr.toFixed(2)), T: Number(tCurr.toFixed(1)) });
    } else {
      const vCurr = V1_m3 + frac * (V2_m3 - V1_m3);
      let pCurrPa = P1_Pa;
      let tCurr = T1;
      if (params.process === 'isothermal') {
        pCurrPa = safeDiv(P1_Pa * V1_m3, vCurr, P1_Pa);
        tCurr = T1;
      } else if (params.process === 'isobaric') {
        pCurrPa = P1_Pa;
        tCurr = T1 * safeDiv(vCurr, V1_m3, 1);
      } else {
        pCurrPa = P1_Pa * Math.pow(safeDiv(V1_m3, vCurr, 1), gamma);
        tCurr = T1 * Math.pow(safeDiv(V1_m3, vCurr, 1), gamma - 1);
      }
      pvCurve.push({
        V: Number((vCurr * 1000).toFixed(2)),
        P: Number((pCurrPa / 1000).toFixed(2)),
        T: Number(tCurr.toFixed(1)),
      });
    }
  }

  return {
    T1,
    P2: P2_Pa / 1000,
    T2,
    work,
    deltaU,
    deltaQ,
    avgKineticEnergyPerMolecule: avgKE,
    carnotEfficiency,
    effectiveEfficiency,
    Q_in_engine,
    W_engine,
    Q_out_engine,
    pvCurve,
  };
}

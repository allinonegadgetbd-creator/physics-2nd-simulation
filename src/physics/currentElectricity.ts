import { clamp, safeDiv } from './constants';

export type CircuitTopology = 'series' | 'parallel' | 'mixed';

export interface DCCircuitParams {
  emf: number; // V (1.5 - 24)
  internalR: number; // Ohm (0 - 5)
  R1: number; // Ohm (1 - 100)
  R2: number; // Ohm (1 - 100)
  R3: number; // Ohm (1 - 100)
  topology: CircuitTopology;
  switchClosed: boolean;
  wireResistivity_nOhmM: number; // e.g. 17 for copper
  wireLength_m: number; // 1 - 50
  wireArea_mm2: number; // 0.5 - 10
  duration_s: number; // for energy W = P*t
}

export interface DCCircuitResult {
  Req_ext: number;
  R_total: number;
  I_total: number;
  V_terminal: number;
  P_total: number;
  P_internal_loss: number;
  W_total_J: number;
  wireResistance_Ohm: number;
  branches: Array<{ label: string; R: number; I: number; V: number; P: number }>;
  viCurve: Array<{ I: number; V_terminal: number; P_load: number }>;
}

export function calculateDCCircuit(params: DCCircuitParams): DCCircuitResult {
  const E = clamp(params.emf, 0.5, 50);
  const r = clamp(params.internalR, 0, 20);
  const R1 = clamp(params.R1, 0.5, 500);
  const R2 = clamp(params.R2, 0.5, 500);
  const R3 = clamp(params.R3, 0.5, 500);

  let Req_ext = 0;
  if (params.topology === 'series') {
    Req_ext = R1 + R2 + R3;
  } else if (params.topology === 'parallel') {
    Req_ext = 1 / (1 / R1 + 1 / R2 + 1 / R3);
  } else {
    // Mixed: R1 in series with (R2 || R3)
    const r23 = (R2 * R3) / (R2 + R3);
    Req_ext = R1 + r23;
  }

  const R_total = Req_ext + r;
  const I_total = params.switchClosed ? safeDiv(E, R_total, 0) : 0;
  const V_terminal = params.switchClosed ? E - I_total * r : E;
  const P_total = V_terminal * I_total;
  const P_internal_loss = I_total * I_total * r;
  const W_total_J = P_total * clamp(params.duration_s, 1, 3600);

  let branches: DCCircuitResult['branches'] = [];
  if (!params.switchClosed) {
    branches = [
      { label: 'R1', R: R1, I: 0, V: 0, P: 0 },
      { label: 'R2', R: R2, I: 0, V: 0, P: 0 },
      { label: 'R3', R: R3, I: 0, V: 0, P: 0 },
    ];
  } else if (params.topology === 'series') {
    branches = [
      { label: 'R1', R: R1, I: I_total, V: I_total * R1, P: I_total * I_total * R1 },
      { label: 'R2', R: R2, I: I_total, V: I_total * R2, P: I_total * I_total * R2 },
      { label: 'R3', R: R3, I: I_total, V: I_total * R3, P: I_total * I_total * R3 },
    ];
  } else if (params.topology === 'parallel') {
    const i1 = V_terminal / R1;
    const i2 = V_terminal / R2;
    const i3 = V_terminal / R3;
    branches = [
      { label: 'R1', R: R1, I: i1, V: V_terminal, P: V_terminal * i1 },
      { label: 'R2', R: R2, I: i2, V: V_terminal, P: V_terminal * i2 },
      { label: 'R3', R: R3, I: i3, V: V_terminal, P: V_terminal * i3 },
    ];
  } else {
    const v1 = I_total * R1;
    const v23 = V_terminal - v1;
    const i2 = v23 / R2;
    const i3 = v23 / R3;
    branches = [
      { label: 'R1', R: R1, I: I_total, V: v1, P: v1 * I_total },
      { label: 'R2', R: R2, I: i2, V: v23, P: v23 * i2 },
      { label: 'R3', R: R3, I: i3, V: v23, P: v23 * i3 },
    ];
  }

  const rho = clamp(params.wireResistivity_nOhmM, 1, 2000) * 1e-9;
  const L = clamp(params.wireLength_m, 0.1, 200);
  const A = clamp(params.wireArea_mm2, 0.1, 50) * 1e-6;
  const wireResistance_Ohm = safeDiv(rho * L, A, 0);

  const maxI = r > 0.05 ? E / r : 10;
  const viCurve: DCCircuitResult['viCurve'] = [];
  for (let i = 0; i <= 20; i++) {
    const curr = (i / 20) * maxI;
    const vt = Math.max(0, E - curr * r);
    viCurve.push({
      I: Number(curr.toFixed(2)),
      V_terminal: Number(vt.toFixed(2)),
      P_load: Number((vt * curr).toFixed(2)),
    });
  }

  return {
    Req_ext,
    R_total,
    I_total,
    V_terminal,
    P_total,
    P_internal_loss,
    W_total_J,
    wireResistance_Ohm,
    branches,
    viCurve,
  };
}

export type BridgeMode = 'meter-bridge' | 'potentiometer';

export interface BridgeParams {
  mode: BridgeMode;
  knownR: number; // Ohm (1 - 100)
  trueUnknownX: number; // Ohm (1 - 100)
  jockeyPosCm: number; // 1 - 99 cm
  E1_V: number; // standard cell EMF
  E2_V: number; // test cell EMF
  driverV: number; // potentiometer driver voltage (> max(E1, E2))
  wireLengthCm: number; // 100 for meter bridge, 400 or 1000 for potentiometer
  sensitivity: number; // 1..5
  leastCountCm: number; // e.g., 0.1 cm
  repeatedReadingsCm: number[];
}

export interface MeasurementStats {
  count: number;
  mean: number;
  meanDeviation: number;
  stdDeviation: number;
  absError: number;
  relError: number;
  pctError: number;
}

export function calculateMeasurementStats(readings: number[], trueValue: number): MeasurementStats {
  if (readings.length === 0) {
    return {
      count: 0,
      mean: 0,
      meanDeviation: 0,
      stdDeviation: 0,
      absError: 0,
      relError: 0,
      pctError: 0,
    };
  }
  const n = readings.length;
  const mean = readings.reduce((a, b) => a + b, 0) / n;
  const meanDeviation = readings.reduce((acc, v) => acc + Math.abs(v - mean), 0) / n;
  const variance =
    n > 1 ? readings.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (n - 1) : 0;
  const stdDeviation = Math.sqrt(variance);
  const absError = Math.abs(mean - trueValue);
  const relError = safeDiv(absError, Math.abs(trueValue), 0);
  const pctError = relError * 100;
  return { count: n, mean, meanDeviation, stdDeviation, absError, relError, pctError };
}

export interface BridgeResult {
  nullPointCm: number;
  galvanometerDeflection: number; // -1 to +1
  measuredValue: number; // X_measured (Ohm) or E2_measured (V)
  trueValue: number;
  percentError: number;
  potentialGradientVcm: number;
  deflectionCurve: Array<{ posCm: number; deflection: number }>;
  stats: MeasurementStats;
}

export function calculateBridgeLab(params: BridgeParams): BridgeResult {
  if (params.mode === 'meter-bridge') {
    const R = clamp(params.knownR, 1, 200);
    const X_true = clamp(params.trueUnknownX, 1, 200);
    const l_null = (100 * X_true) / (X_true + R);
    const l = clamp(params.jockeyPosCm, 1, 99);
    const measuredX = R * safeDiv(l, 100 - l, 1);

    const diff = l - l_null;
    const rawDefl = Math.tanh((diff / 18) * params.sensitivity);
    const percentError = safeDiv(Math.abs(measuredX - X_true), X_true, 0) * 100;

    const deflectionCurve: BridgeResult['deflectionCurve'] = [];
    for (let p = 5; p <= 95; p += 5) {
      deflectionCurve.push({
        posCm: p,
        deflection: Number((Math.tanh(((p - l_null) / 18) * params.sensitivity) * 30).toFixed(2)),
      });
    }

    const derivedValues = params.repeatedReadingsCm.map((pos) =>
      R * safeDiv(clamp(pos, 1, 99), 100 - clamp(pos, 1, 99), 1)
    );
    const stats = calculateMeasurementStats(derivedValues, X_true);

    return {
      nullPointCm: l_null,
      galvanometerDeflection: rawDefl,
      measuredValue: measuredX,
      trueValue: X_true,
      percentError,
      potentialGradientVcm: 0,
      deflectionCurve,
      stats,
    };
  } else {
    const L = clamp(params.wireLengthCm, 100, 1000);
    const driver = clamp(params.driverV, 2, 12);
    const k = driver / L; // V/cm
    const E1 = clamp(params.E1_V, 0.5, driver - 0.3);
    const E2 = clamp(params.E2_V, 0.2, driver - 0.3);
    const l1 = E1 / k;
    const l2_null = E2 / k;
    const l = clamp(params.jockeyPosCm, 1, L - 1);
    const measuredE2 = E1 * safeDiv(l, l1, 1);
    const rawDefl = Math.tanh(((l - l2_null) / (L * 0.15)) * params.sensitivity);
    const percentError = safeDiv(Math.abs(measuredE2 - E2), E2, 0) * 100;

    const deflectionCurve: BridgeResult['deflectionCurve'] = [];
    for (let i = 1; i <= 19; i++) {
      const pos = (i / 20) * L;
      deflectionCurve.push({
        posCm: Math.round(pos),
        deflection: Number((Math.tanh(((pos - l2_null) / (L * 0.15)) * params.sensitivity) * 30).toFixed(2)),
      });
    }

    const derivedValues = params.repeatedReadingsCm.map((pos) => E1 * safeDiv(pos, l1, 1));
    const stats = calculateMeasurementStats(derivedValues, E2);

    return {
      nullPointCm: l2_null,
      galvanometerDeflection: rawDefl,
      measuredValue: measuredE2,
      trueValue: E2,
      percentError,
      potentialGradientVcm: k,
      deflectionCurve,
      stats,
    };
  }
}

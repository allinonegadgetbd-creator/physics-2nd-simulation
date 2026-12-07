import { PHYS, clamp, safeDiv } from './constants';

export interface PointCharge {
  id: string;
  qMicroC: number; // micro-Coulombs (-10 to +10)
  x: number; // meters (-2 to 2)
  y: number; // meters (-2 to 2)
}

export interface ElectricFieldAtPoint {
  Ex: number; // N/C
  Ey: number; // N/C
  Emag: number; // N/C
  V: number; // Volts
  Fx: number; // N on test charge
  Fy: number; // N on test charge
  Fmag: number; // N
  U: number; // J potential energy of test charge
}

export function evaluateElectricField(
  charges: PointCharge[],
  px: number,
  py: number,
  testChargeMicroC = 1
): ElectricFieldAtPoint {
  let Ex = 0;
  let Ey = 0;
  let V = 0;

  for (const ch of charges) {
    const q = ch.qMicroC * 1e-6;
    const dx = px - ch.x;
    const dy = py - ch.y;
    const r2 = Math.max(dx * dx + dy * dy, 0.015); // softening core prevents 0-division
    const r = Math.sqrt(r2);
    const eMag = (PHYS.ke * q) / r2;
    Ex += eMag * (dx / r);
    Ey += eMag * (dy / r);
    V += (PHYS.ke * q) / r;
  }

  const Emag = Math.hypot(Ex, Ey);
  const qTest = testChargeMicroC * 1e-6;
  const Fx = qTest * Ex;
  const Fy = qTest * Ey;
  const Fmag = Math.hypot(Fx, Fy);
  const U = qTest * V;

  return { Ex, Ey, Emag, V, Fx, Fy, Fmag, U };
}

export function generateFieldRadialProfile(qMicroC: number) {
  const q = qMicroC * 1e-6;
  const points: Array<{ r: number; E: number; V: number }> = [];
  for (let r = 0.2; r <= 2.5; r += 0.1) {
    const E = Math.abs((PHYS.ke * q) / (r * r));
    const V = (PHYS.ke * q) / r;
    points.push({
      r: Number(r.toFixed(2)),
      E: Number((E / 1000).toFixed(2)), // kN/C
      V: Number((V / 1000).toFixed(2)), // kV
    });
  }
  return points;
}

export interface CapacitorParams {
  areaCm2: number; // 20 - 400 cm²
  distanceMm: number; // 1 - 20 mm
  dielectricK: number; // 1 (air) to 10
  voltageV: number; // 1 - 24 V
  batteryConnected: boolean;
  initialQ_nC?: number; // used when battery is disconnected
  networkMode: 'series' | 'parallel';
  c1_uF: number;
  c2_uF: number;
  c3_uF: number;
}

export interface CapacitorResult {
  capacitance_pF: number;
  charge_nC: number;
  voltage_V: number;
  energy_nJ: number;
  field_kVm: number;
  Ceq_uF: number;
  branchData: Array<{ name: string; C_uF: number; V_V: number; Q_uC: number; U_mJ: number }>;
  cVsDistanceCurve: Array<{ d_mm: number; C_pF: number }>;
}

export function calculateCapacitor(params: CapacitorParams): CapacitorResult {
  const A = clamp(params.areaCm2, 10, 1000) * 1e-4;
  const d = clamp(params.distanceMm, 0.5, 50) * 1e-3;
  const k = clamp(params.dielectricK, 1, 20);
  const V_source = clamp(params.voltageV, 0.5, 100);

  const C = (k * PHYS.eps0 * A) / d; // Farads
  let Q: number;
  let V: number;

  if (params.batteryConnected) {
    V = V_source;
    Q = C * V;
  } else {
    Q = (params.initialQ_nC ?? (C * V_source * 1e9)) * 1e-9;
    V = safeDiv(Q, C, 0);
  }

  const U = 0.5 * Q * V;
  const field_Vm = safeDiv(V, d, 0);

  const c1 = clamp(params.c1_uF, 0.5, 50);
  const c2 = clamp(params.c2_uF, 0.5, 50);
  const c3 = clamp(params.c3_uF, 0.5, 50);

  let Ceq_uF: number;
  let branchData: CapacitorResult['branchData'];

  if (params.networkMode === 'parallel') {
    Ceq_uF = c1 + c2 + c3;
    branchData = [
      { name: 'C1', C_uF: c1, V_V: V_source, Q_uC: c1 * V_source, U_mJ: 0.5 * c1 * V_source * V_source * 1e-3 },
      { name: 'C2', C_uF: c2, V_V: V_source, Q_uC: c2 * V_source, U_mJ: 0.5 * c2 * V_source * V_source * 1e-3 },
      { name: 'C3', C_uF: c3, V_V: V_source, Q_uC: c3 * V_source, U_mJ: 0.5 * c3 * V_source * V_source * 1e-3 },
    ];
  } else {
    Ceq_uF = 1 / (1 / c1 + 1 / c2 + 1 / c3);
    const Q_series = Ceq_uF * V_source;
    branchData = [
      { name: 'C1', C_uF: c1, V_V: Q_series / c1, Q_uC: Q_series, U_mJ: (0.5 * Q_series * Q_series) / c1 * 1e-3 },
      { name: 'C2', C_uF: c2, V_V: Q_series / c2, Q_uC: Q_series, U_mJ: (0.5 * Q_series * Q_series) / c2 * 1e-3 },
      { name: 'C3', C_uF: c3, V_V: Q_series / c3, Q_uC: Q_series, U_mJ: (0.5 * Q_series * Q_series) / c3 * 1e-3 },
    ];
  }

  const cVsDistanceCurve: Array<{ d_mm: number; C_pF: number }> = [];
  for (let distMm = 1; distMm <= 20; distMm += 1) {
    const cVal = ((k * PHYS.eps0 * A) / (distMm * 1e-3)) * 1e12;
    cVsDistanceCurve.push({ d_mm: distMm, C_pF: Number(cVal.toFixed(2)) });
  }

  return {
    capacitance_pF: C * 1e12,
    charge_nC: Q * 1e9,
    voltage_V: V,
    energy_nJ: U * 1e9,
    field_kVm: field_Vm / 1000,
    Ceq_uF,
    branchData,
    cVsDistanceCurve,
  };
}

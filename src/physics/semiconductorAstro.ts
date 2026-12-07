import { PHYS, clamp, safeDiv } from './constants';

export interface SemiconductorParams {
  diodeVoltage_V: number; // -2 to +1.0 V
  idealityN: number; // 1.0 - 2.0
  tempK: number; // 250 - 400 K
  supplyVCC_V: number; // 5 - 24 V
  loadRL_kOhm: number; // 0.5 - 10 kOhm
  baseCurrent_uA: number; // 0 - 150 uA
  beta: number; // 20 - 250
  inputSignal_mV: number; // 5 - 100 mV amplitude
}

export interface SemiconductorResult {
  diodeCurrent_mA: number;
  dynamicResistance_Ohm: number;
  alpha: number;
  IB_uA: number;
  IC_mA: number;
  IE_mA: number;
  VCE_V: number;
  region: 'Cutoff' | 'Active' | 'Saturation';
  voltageGain: number;
  isClipping: boolean;
  diodeIVCurve: Array<{ V: number; I_mA: number }>;
  waveformData: Array<{ deg: number; vIn_mV: number; vOut_V: number }>;
}

export function calculateSemiconductor(params: SemiconductorParams): SemiconductorResult {
  const Is = 1e-11; // 10 pA saturation current
  const n = clamp(params.idealityN, 1, 2.5);
  const T = clamp(params.tempK, 200, 450);
  const Vt = (n * PHYS.kB * T) / PHYS.e;
  const Vd = clamp(params.diodeVoltage_V, -5, 1.05);

  const diodeCurrent_A = Is * (Math.exp(clamp(Vd / Vt, -40, 26)) - 1);
  const diodeCurrent_mA = diodeCurrent_A * 1e3;
  const dynamicResistance_Ohm =
    Vd > 0.15 ? safeDiv(Vt, Math.max(diodeCurrent_A, 1e-9), 1e6) : 1e6;

  const beta = clamp(params.beta, 10, 400);
  const alpha = beta / (1 + beta);
  const VCC = clamp(params.supplyVCC_V, 3, 30);
  const RL_Ohm = clamp(params.loadRL_kOhm, 0.2, 20) * 1000;
  const IB_uA = clamp(params.baseCurrent_uA, 0, 300);
  const IB_A = IB_uA * 1e-6;

  const maxIC_sat = (VCC - 0.2) / RL_Ohm;
  const idealIC = beta * IB_A;
  let region: SemiconductorResult['region'] = 'Active';
  let IC_A = idealIC;

  if (IB_uA <= 0.5) {
    region = 'Cutoff';
    IC_A = 0;
  } else if (idealIC >= maxIC_sat) {
    region = 'Saturation';
    IC_A = maxIC_sat;
  }

  const IE_A = IC_A + IB_A;
  const VCE_V = Math.max(0.2, VCC - IC_A * RL_Ohm);
  // Small-signal CE voltage gain approximation |Av| ~ gm * RL where gm = IC / 0.026V
  const gm = IC_A / 0.026;
  const voltageGain = region === 'Active' ? gm * RL_Ohm : 0;

  const diodeIVCurve: SemiconductorResult['diodeIVCurve'] = [];
  for (let v = -1.0; v <= 0.85; v += 0.05) {
    const i_mA = Is * (Math.exp(clamp(v / Vt, -40, 26)) - 1) * 1e3;
    diodeIVCurve.push({ V: Number(v.toFixed(2)), I_mA: Number(Math.min(i_mA, 120).toFixed(3)) });
  }

  const vInAmp_V = clamp(params.inputSignal_mV, 1, 200) * 1e-3;
  let isClipping = false;
  const waveformData: SemiconductorResult['waveformData'] = [];
  for (let deg = 0; deg <= 360; deg += 15) {
    const vIn = vInAmp_V * Math.sin((deg * Math.PI) / 180);
    const rawVout = VCE_V - voltageGain * vIn;
    if (rawVout > VCC || rawVout < 0.2) isClipping = true;
    const clampedVout = clamp(rawVout, 0.2, VCC);
    waveformData.push({
      deg,
      vIn_mV: Number((vIn * 1000).toFixed(2)),
      vOut_V: Number(clampedVout.toFixed(3)),
    });
  }

  return {
    diodeCurrent_mA,
    dynamicResistance_Ohm,
    alpha,
    IB_uA,
    IC_mA: IC_A * 1e3,
    IE_mA: IE_A * 1e3,
    VCE_V,
    region,
    voltageGain,
    isClipping,
    diodeIVCurve,
    waveformData,
  };
}

export interface AstrophysicsParams {
  solarMasses: number; // 0.000003 (Earth) to 100 Solar Masses
  objectRadius_km: number; // 0.5 to 700000 km
}

export interface AstrophysicsResult {
  mass_kg: number;
  schwarzschildRadius_km: number;
  radiusRatio: number; // R / Rs
  isBlackHole: boolean;
  surfaceEscapeRatioC: number;
  rsVsMassCurve: Array<{ solarMasses: number; Rs_km: number }>;
}

export function calculateAstrophysics(params: AstrophysicsParams): AstrophysicsResult {
  const solarMasses = clamp(params.solarMasses, 1e-6, 1000);
  const mass_kg = solarMasses * PHYS.solarMass;
  const Rs_m = (2 * PHYS.G * mass_kg) / (PHYS.c * PHYS.c);
  const schwarzschildRadius_km = Rs_m / 1000;
  const R_km = clamp(params.objectRadius_km, 0.1, 2000000);
  const radiusRatio = safeDiv(R_km, schwarzschildRadius_km, 1);
  const isBlackHole = R_km <= schwarzschildRadius_km;
  const vEsc = Math.sqrt((2 * PHYS.G * mass_kg) / (R_km * 1000));
  const surfaceEscapeRatioC = Math.min(vEsc / PHYS.c, 1);

  const rsVsMassCurve: AstrophysicsResult['rsVsMassCurve'] = [];
  const maxM = Math.max(20, Math.ceil(solarMasses * 1.5));
  for (let i = 1; i <= 15; i++) {
    const mSun = (i / 15) * maxM;
    const rs = ((2 * PHYS.G * mSun * PHYS.solarMass) / (PHYS.c * PHYS.c)) / 1000;
    rsVsMassCurve.push({ solarMasses: Number(mSun.toFixed(1)), Rs_km: Number(rs.toFixed(2)) });
  }

  return {
    mass_kg,
    schwarzschildRadius_km,
    radiusRatio,
    isBlackHole,
    surfaceEscapeRatioC,
    rsVsMassCurve,
  };
}

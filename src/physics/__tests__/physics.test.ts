import { describe, expect, it } from 'vitest';
import { calculateThermodynamics, convertTemperature } from '../thermodynamics';
import { calculateCapacitor, evaluateElectricField } from '../electrostatics';
import { calculateBridgeLab, calculateDCCircuit, calculateMeasurementStats } from '../currentElectricity';
import { calculateFluxDipole, calculateMagneticFieldLab } from '../magnetism';
import { calculateACCircuit, calculateInduction } from '../inductionAc';
import { calculateOptics, calculateWaveOptics } from '../optics';
import { calculateBohr, calculateNuclear, calculateQuantum, calculateRelativity } from '../modernPhysics';
import { calculateAstrophysics, calculateSemiconductor } from '../semiconductorAstro';

describe('Physics Engines Accuracy Verification', () => {
  it('Sim 01 Thermodynamics: temperature conversion & isothermal/Carnot', () => {
    const t = convertTemperature(100);
    expect(t.K).toBeCloseTo(373.15, 2);
    expect(t.F).toBeCloseTo(212, 2);

    const res = calculateThermodynamics({
      process: 'isothermal',
      moles: 1,
      P1: 100,
      V1: 10,
      V2: 20,
      gamma: 1.4,
      T_hot: 600,
      T_cold: 300,
      realMode: false,
      heatLossFraction: 0.15,
    });
    expect(res.P2).toBeCloseTo(50, 1);
    expect(res.deltaU).toBeCloseTo(0, 5);
    expect(res.deltaQ).toBeCloseTo(res.work, 3);
    expect(res.carnotEfficiency).toBeCloseTo(0.5, 4);
  });

  it('Sim 02 & 03 Electrostatics: dipole potential & parallel plate capacitor', () => {
    const field = evaluateElectricField(
      [
        { id: '1', qMicroC: 2, x: -1, y: 0 },
        { id: '2', qMicroC: -2, x: 1, y: 0 },
      ],
      0,
      0,
      1
    );
    expect(field.V).toBeCloseTo(0, 4);
    expect(field.Ex).toBeGreaterThan(0);

    const cap = calculateCapacitor({
      areaCm2: 100,
      distanceMm: 2,
      dielectricK: 1,
      voltageV: 10,
      batteryConnected: true,
      networkMode: 'series',
      c1_uF: 4,
      c2_uF: 4,
      c3_uF: 2,
    });
    expect(cap.Ceq_uF).toBeCloseTo(1, 5);
    expect(cap.capacitance_pF).toBeCloseTo(44.27, 1);
  });

  it('Sim 04 & 05 Current Electricity: terminal voltage, meter bridge, & stats', () => {
    const dc = calculateDCCircuit({
      emf: 12,
      internalR: 1,
      R1: 2,
      R2: 3,
      R3: 6,
      topology: 'mixed',
      switchClosed: true,
      wireResistivity_nOhmM: 17,
      wireLength_m: 10,
      wireArea_mm2: 1,
      duration_s: 10,
    });
    // R2 || R3 = 2 Ohm; R_ext = 2 + 2 = 4 Ohm; R_total = 5 Ohm; I = 2.4 A
    expect(dc.Req_ext).toBeCloseTo(4, 4);
    expect(dc.I_total).toBeCloseTo(2.4, 4);
    expect(dc.V_terminal).toBeCloseTo(9.6, 4);

    const bridge = calculateBridgeLab({
      mode: 'meter-bridge',
      knownR: 10,
      trueUnknownX: 15,
      jockeyPosCm: 60,
      E1_V: 1.5,
      E2_V: 1.2,
      driverV: 4,
      wireLengthCm: 100,
      sensitivity: 2,
      leastCountCm: 0.1,
      repeatedReadingsCm: [59.8, 60.0, 60.2],
    });
    expect(bridge.nullPointCm).toBeCloseTo(60, 4);
    expect(bridge.galvanometerDeflection).toBeCloseTo(0, 4);

    const stats = calculateMeasurementStats([10.0, 10.2, 9.8], 10.0);
    expect(stats.mean).toBeCloseTo(10.0, 4);
    expect(stats.stdDeviation).toBeCloseTo(0.2, 4);
  });

  it('Sim 06 & 07 Magnetism: solenoid, Lorentz force, & magnetic flux', () => {
    const mag = calculateMagneticFieldLab({
      sourceType: 'solenoid',
      current_A: 2,
      distance_cm: 5,
      turns_N: 200,
      solenoidLength_cm: 20,
      particleCharge_uC: 10,
      particleMass_mg: 1,
      particleSpeed_mps: 100,
      angleDeg: 0,
      wireLength_m: 1,
      hallThickness_mm: 1,
      carrierDensity_1e28: 8,
    });
    expect(mag.lorentzForce_uN).toBeCloseTo(0, 5); // v parallel to B
    expect(mag.B_mT).toBeCloseTo(4 * Math.PI * 0.2, 2);

    const flux = calculateFluxDipole({
      H_Am: 1000,
      mu_r: 1,
      area_cm2: 100,
      thetaDeg: 60,
      dipoleMoment_Am2: 2,
    });
    expect(flux.flux_mWb).toBeCloseTo(flux.B_mT * 0.01 * 0.5, 4);
  });

  it('Sim 08 & 09 Induction & AC: transformer ratio & RLC resonance', () => {
    const ind = calculateInduction({
      mode: 'transformer',
      B_T: 0.5,
      coilTurns_N: 100,
      coilArea_cm2: 50,
      magnetSpeed_mps: 2,
      rodLength_m: 0.5,
      coilResistance_Ohm: 5,
      selfInductance_mH: 20,
      genAngularSpeed_radS: 20,
      primaryV: 220,
      primaryTurns: 100,
      secondaryTurns: 200,
      primaryCurrent_A: 2,
      realMode: false,
    });
    expect(ind.transformerVs_V).toBeCloseTo(440, 4);
    expect(ind.transformerIs_A).toBeCloseTo(1, 4);

    const ac = calculateACCircuit({
      V0_V: 100,
      freq_Hz: 50,
      R_Ohm: 10,
      L_mH: 100,
      C_uF: 100,
      includeCapacitor: false,
      windingR_Ohm: 2,
      realMode: false,
    });
    expect(ac.Vrms).toBeCloseTo(70.71, 1);
    expect(ac.VrectAvg).toBeCloseTo(63.66, 1);
  });

  it('Sim 10 & 11 Optics: critical angle, thin lens, & double-slit fringe width', () => {
    const opt = calculateOptics({
      mode: 'lens-mirror',
      n1: 1.5,
      n2: 1.0,
      incidenceDeg: 45,
      element: 'convex-lens',
      focalLengthAbs_cm: 10,
      objectDistance_cm: 20,
      objectHeight_cm: 4,
      prismAngleDeg: 60,
      prismN: 1.5,
      lensR1_cm: 20,
      lensR2_cm: 20,
    });
    expect(opt.isTIR).toBe(true);
    expect(opt.imageDistance_cm).toBeCloseTo(20, 4);
    expect(opt.magnification).toBeCloseTo(-1, 4);

    const wave = calculateWaveOptics({
      mode: 'double-slit',
      frequency_Hz: 2,
      wavelength_m: 2,
      amplitude_m: 1,
      lightWavelength_nm: 600,
      slitSeparation_mm: 0.3,
      slitWidth_mm: 0.05,
      screenDist_m: 1.5,
      phaseDiffDeg: 0,
    });
    expect(wave.waveSpeed_mps).toBeCloseTo(4, 4);
    expect(wave.fringeWidth_mm).toBeCloseTo(3.0, 4);
  });

  it('Sim 12-15 Modern Physics: relativity, photoelectric, Bohr, & nuclear decay', () => {
    const rel = calculateRelativity({
      beta: 0.6,
      properLength_m: 100,
      properTime_s: 10,
      restMass_kg: 1,
    });
    expect(rel.gamma).toBeCloseTo(1.25, 4);
    expect(rel.contractedLength_m).toBeCloseTo(80, 4);
    expect(rel.dilatedTime_s).toBeCloseTo(12.5, 4);

    const qm = calculateQuantum({
      wavelength_nm: 700,
      workFunction_eV: 2.5,
      intensityPct: 80,
      collectorVoltage_V: 0,
      electronKE_eV: 100,
      comptonLambda_pm: 50,
      comptonAngleDeg: 90,
    });
    expect(qm.isEmitting).toBe(false);
    expect(qm.comptonShift_pm).toBeCloseTo(2.426, 2);

    const bohr = calculateBohr({ Z: 1, nInitial: 3, nFinal: 2 });
    expect(bohr.isEmission).toBe(true);
    expect(bohr.photonWavelength_nm).toBeCloseTo(656, 0);

    const nuc = calculateNuclear({
      N0: 200,
      halfLife_s: 10,
      time_s: 20,
      Z_protons: 2,
      A_massNumber: 4,
      actualMass_u: 4.002603,
    });
    expect(nuc.remainingN).toBeCloseTo(50, 2);
    expect(nuc.bindingEnergy_MeV).toBeGreaterThan(25);
  });

  it('Sim 16 & 17 Semiconductor & Astrophysics: BJT gain & Schwarzschild radius', () => {
    const semi = calculateSemiconductor({
      diodeVoltage_V: 0.7,
      idealityN: 1.5,
      tempK: 300,
      supplyVCC_V: 12,
      loadRL_kOhm: 2,
      baseCurrent_uA: 30,
      beta: 100,
      inputSignal_mV: 10,
    });
    expect(semi.IC_mA).toBeCloseTo(3.0, 2);
    expect(semi.region).toBe('Active');
    expect(semi.VCE_V).toBeCloseTo(6.0, 2);

    const astro = calculateAstrophysics({
      solarMasses: 1,
      objectRadius_km: 2,
    });
    expect(astro.schwarzschildRadius_km).toBeCloseTo(2.95, 1);
    expect(astro.isBlackHole).toBe(true);
  });
});

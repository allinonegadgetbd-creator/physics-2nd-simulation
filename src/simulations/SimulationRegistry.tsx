import React from 'react';
import type { SimulationId } from '../types/physics';
import { ThermoSim } from './ThermoSim';
import { CapacitanceSim, ElectrostaticsFieldSim } from './ElectrostaticsSim';
import { DCCircuitSim, MeterBridgeSim } from './CurrentSim';
import { MagneticFluxSim, MagnetismFieldSim } from './MagnetismSim';
import { ACCircuitSim, InductionSim } from './InductionAcSim';
import { OpticsBenchSim, WaveOpticsSim } from './OpticsSim';
import { BohrAtomSim, NuclearDecaySim, QuantumPhotoelectricSim, RelativitySim } from './ModernSim';
import { AstrophysicsSim, SemiconductorSim } from './SemiconductorAstroSim';

export const SimulationRenderer: React.FC<{ id: SimulationId }> = ({ id }) => {
  switch (id) {
    case 'sim-01':
      return <ThermoSim />;
    case 'sim-02':
      return <ElectrostaticsFieldSim />;
    case 'sim-03':
      return <CapacitanceSim />;
    case 'sim-04':
      return <DCCircuitSim />;
    case 'sim-05':
      return <MeterBridgeSim />;
    case 'sim-06':
      return <MagnetismFieldSim />;
    case 'sim-07':
      return <MagneticFluxSim />;
    case 'sim-08':
      return <InductionSim />;
    case 'sim-09':
      return <ACCircuitSim />;
    case 'sim-10':
      return <OpticsBenchSim />;
    case 'sim-11':
      return <WaveOpticsSim />;
    case 'sim-12':
      return <RelativitySim />;
    case 'sim-13':
      return <QuantumPhotoelectricSim />;
    case 'sim-14':
      return <BohrAtomSim />;
    case 'sim-15':
      return <NuclearDecaySim />;
    case 'sim-16':
      return <SemiconductorSim />;
    case 'sim-17':
      return <AstrophysicsSim />;
    default:
      return <ThermoSim />;
  }
};

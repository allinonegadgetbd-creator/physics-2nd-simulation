import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getSimulationById } from '../data/curriculumSimulations';
import {
  calculateACCircuit,
  calculateInduction,
  type ACCircuitParams,
  type InductionMode,
  type InductionParams,
} from '../physics/inductionAc';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

const DEFAULT_IND: InductionParams = {
  mode: 'generator',
  B_T: 0.4,
  coilTurns_N: 100,
  coilArea_cm2: 80,
  magnetSpeed_mps: 2.5,
  rodLength_m: 0.6,
  coilResistance_Ohm: 10,
  selfInductance_mH: 50,
  genAngularSpeed_radS: 20,
  primaryV: 220,
  primaryTurns: 200,
  secondaryTurns: 400,
  primaryCurrent_A: 2.0,
  realMode: false,
};

export const InductionSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-08');

  const [params, setParams] = useState<InductionParams>(DEFAULT_IND);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(0);

  const result = useMemo(() => calculateInduction(params, simTime), [params, simTime]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setSimTime((t) => (t + dt) % 10);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const dark = prefs.theme === 'dark';
    ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    if (params.mode === 'magnet-coil') {
      const magX = cx - 70 + Math.sin(simTime * Math.max(0.5, Math.abs(params.magnetSpeed_mps))) * 68;
      // Stationary coil
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      for (let i = 0; i < 6; i++) {
        ctx.strokeRect(cx + 35 + i * 8, cy - 42, 6, 84);
      }
      // Moving bar magnet
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(magX - 50, cy - 18, 45, 36);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(magX - 5, cy - 18, 45, 36);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 12px sans-serif';
      ctx.fillText('S', magX - 32, cy + 5);
      ctx.fillText('N', magX + 14, cy + 5);
    } else if (params.mode === 'generator') {
      // Magnetic poles
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(28, cy - 48, 36, 96);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(w - 64, cy - 48, 36, 96);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14px sans-serif';
      ctx.fillText('N', 41, cy + 5);
      ctx.fillText('S', w - 51, cy + 5);

      // Rotating coil projection
      const ang = simTime * params.genAngularSpeed_radS * 0.25;
      const projH = Math.max(8, Math.abs(Math.cos(ang)) * 56);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 4;
      ctx.strokeRect(cx - 56, cy - projH, 112, projH * 2);
    } else {
      // Transformer core
      ctx.strokeStyle = dark ? '#475569' : '#64748B';
      ctx.lineWidth = 14;
      ctx.strokeRect(cx - 95, cy - 58, 190, 116);
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(cx - 112, cy - 35 + i * 16);
        ctx.lineTo(cx - 78, cy - 35 + i * 16);
        ctx.stroke();
      }
      ctx.strokeStyle = '#F59E0B';
      for (let i = 0; i < Math.min(10, Math.round(params.secondaryTurns / 100) + 3); i++) {
        ctx.beginPath();
        ctx.moveTo(cx + 78, cy - 40 + i * 9);
        ctx.lineTo(cx + 112, cy - 40 + i * 9);
        ctx.stroke();
      }
    }

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillText(
      params.mode === 'transformer'
        ? `Vₚ = ${params.primaryV} V → Vₛ = ${result.transformerVs_V.toFixed(1)} V (${result.efficiencyPct.toFixed(0)}% eff.)`
        : `EMF ε = ${result.emf_V.toFixed(2)} V   |   I_ind = ${result.inducedCurrent_A.toFixed(2)} A`,
      16,
      24
    );
  }, [params, result, simTime, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams(DEFAULT_IND);
        setSimTime(0);
      }}
      onStepForward={() => setSimTime((t) => (t + 0.1) % 10)}
      speed={speed}
      onChangeSpeed={setSpeed}
      simTime={simTime}
      onScrubTime={setSimTime}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1">
            {(
              [
                { id: 'magnet-coil', label: bi('Magnet', 'চুম্বক') },
                { id: 'generator', label: bi('Generator', 'জেনারেটর') },
                { id: 'transformer', label: bi('Transformer', 'ট্রান্সফরমার') },
              ] as Array<{ id: InductionMode; label: string }>
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setParams((p) => ({ ...p, mode: m.id }))}
                className={`min-h-[38px] rounded-lg border px-1.5 text-xs font-medium ${
                  params.mode === m.id
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {params.mode === 'transformer' ? (
            <>
              <ParamSlider label={bi('Primary Voltage Vₚ', 'প্রাথমিক ভোল্টেজ Vₚ')} value={params.primaryV} min={10} max={400} step={10} unit="V" onChange={(primaryV) => setParams((p) => ({ ...p, primaryV }))} />
              <ParamSlider label={bi('Primary Turns Nₚ', 'প্রাথমিক পাক Nₚ')} value={params.primaryTurns} min={50} max={1000} step={50} unit="" onChange={(primaryTurns) => setParams((p) => ({ ...p, primaryTurns }))} />
              <ParamSlider label={bi('Secondary Turns Nₛ', 'গৌণ পাক Nₛ')} value={params.secondaryTurns} min={50} max={1500} step={50} unit="" onChange={(secondaryTurns) => setParams((p) => ({ ...p, secondaryTurns }))} />
              <ParamSlider label={bi('Primary Current Iₚ', 'প্রাথমিক প্রবাহ Iₚ')} value={params.primaryCurrent_A} min={0.5} max={15} step={0.5} unit="A" onChange={(primaryCurrent_A) => setParams((p) => ({ ...p, primaryCurrent_A }))} />
              <button
                type="button"
                onClick={() => setParams((p) => ({ ...p, realMode: !p.realMode }))}
                className={`w-full min-h-[40px] rounded-lg text-xs font-semibold ${
                  params.realMode ? 'bg-amber-500 text-slate-950' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {params.realMode ? bi('Mode: Real (Core & Copper Loss)', 'মোড: বাস্তব (কপার/কোর লস)') : bi('Mode: Ideal Transformer', 'মোড: আদর্শ ট্রান্সফরমার')}
              </button>
            </>
          ) : (
            <>
              <ParamSlider label={bi('Magnetic Field B', 'চৌম্বক ক্ষেত্র B')} value={params.B_T} min={0.1} max={1.5} step={0.05} unit="T" onChange={(B_T) => setParams((p) => ({ ...p, B_T }))} />
              <ParamSlider label={bi('Coil Turns N', 'পাকসংখ্যা N')} value={params.coilTurns_N} min={10} max={400} step={10} unit="" onChange={(coilTurns_N) => setParams((p) => ({ ...p, coilTurns_N }))} />
              <ParamSlider label={bi('Coil Area A', 'ক্ষেত্রফল A')} value={params.coilArea_cm2} min={10} max={200} step={10} unit="cm²" onChange={(coilArea_cm2) => setParams((p) => ({ ...p, coilArea_cm2 }))} />
              <ParamSlider label={params.mode === 'generator' ? bi('Angular Speed ω', 'কৌণিক বেগ ω') : bi('Magnet Speed v', 'চুম্বকের বেগ v')} value={params.mode === 'generator' ? params.genAngularSpeed_radS : params.magnetSpeed_mps} min={1} max={40} step={1} unit={params.mode === 'generator' ? 'rad/s' : 'm/s'} onChange={(val) => setParams((p) => (p.mode === 'generator' ? { ...p, genAngularSpeed_radS: val } : { ...p, magnetSpeed_mps: val }))} />
            </>
          )}
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[290px] block"
          aria-label="Electromagnetic induction and transformer simulation"
        />
      }
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Magnetic Flux Φ(t) & Induced EMF ε(t) Waveform', 'ফ্লাক্স Φ(t) এবং আবিষ্ট EMF ε(t)')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.waveform}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="t_ms" stroke={chart.axis} fontSize={11} unit="ms" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="flux_mWb" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Φ (mWb)" />
                <Line type="monotone" dataKey="emf_V" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="EMF (V)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Flux Φ', 'চৌম্বক ফ্লাক্স Φ'), value: result.flux_mWb.toFixed(2), unit: 'mWb' },
        { label: bi('Induced EMF ε', 'আবিষ্ট EMF ε'), value: result.emf_V.toFixed(2), unit: 'V', highlight: true },
        { label: bi('Motional Blv', 'চলন্ত দণ্ডে Blv'), value: result.motionalEmf_V.toFixed(2), unit: 'V' },
        { label: bi('Transformer Vₛ', 'গৌণ ভোল্টেজ Vₛ'), value: result.transformerVs_V.toFixed(1), unit: 'V', highlight: true },
        { label: bi('Transformer Iₛ', 'গৌণ প্রবাহ Iₛ'), value: result.transformerIs_A.toFixed(2), unit: 'A' },
        { label: bi('Turns Ratio Nₛ/Nₚ', 'পাক অনুপাত'), value: result.turnsRatio.toFixed(2), unit: '×' },
      ]}
      substitutions={[
        {
          label: 'Transformer: Vₛ/Vₚ = Nₛ/Nₚ',
          expression: `${params.primaryV} × (${params.secondaryTurns}/${params.primaryTurns})`,
          result: `${result.transformerVs_V.toFixed(1)} V`,
        },
      ]}
    />
  );
};

const DEFAULT_AC: ACCircuitParams = {
  V0_V: 100,
  freq_Hz: 50,
  R_Ohm: 20,
  L_mH: 100,
  C_uF: 80,
  includeCapacitor: true,
  windingR_Ohm: 4,
  realMode: false,
};

export const ACCircuitSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-09');

  const [params, setParams] = useState<ACCircuitParams>(DEFAULT_AC);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [graphView, setGraphView] = useState<'scope' | 'freq'>('scope');
  const [phaseAnim, setPhaseAnim] = useState(0);

  const result = useMemo(() => calculateACCircuit(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setPhaseAnim((p) => (p + dt * 2.4) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, speed]);

  // Draw Phasor Diagram + Instantaneous Meter
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const dark = prefs.theme === 'dark';
    ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    // Left: Phasor circle
    const px = Math.min(130, w * 0.28);
    const py = h / 2;
    const r = Math.min(72, h * 0.34);

    ctx.strokeStyle = dark ? '#334155' : '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.stroke();

    const vAng = -phaseAnim;
    const phiRad = (result.phaseDeg * Math.PI) / 180;
    const iAng = vAng + phiRad; // current lags voltage when XL > XC

    // Voltage phasor
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(vAng) * r, py + Math.sin(vAng) * r);
    ctx.stroke();

    // Current phasor
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + Math.cos(iAng) * (r * 0.72), py + Math.sin(iAng) * (r * 0.72));
    ctx.stroke();

    // Right: Animated oscilloscope preview
    const sx = px + r + 32;
    const sw = Math.max(100, w - sx - 20);
    ctx.strokeStyle = dark ? '#1E293B' : '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(sx, py);
    ctx.lineTo(sx + sw, py);
    ctx.stroke();

    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const frac = i / 60;
      const x = sx + frac * sw;
      const y = py - Math.sin(frac * Math.PI * 4 + phaseAnim) * (r * 0.85);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const frac = i / 60;
      const x = sx + frac * sw;
      const y = py - Math.sin(frac * Math.PI * 4 + phaseAnim - phiRad) * (r * 0.55);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(`Phasor: V₀ (blue) vs I₀ (amber)   |   Phase φ = ${result.phaseDeg.toFixed(1)}°`, 16, 22);
  }, [phaseAnim, result.phaseDeg, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams(DEFAULT_AC)}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Peak Voltage V₀', 'শীর্ষ ভোল্টেজ V₀')} value={params.V0_V} min={10} max={311} step={5} unit="V" onChange={(V0_V) => setParams((p) => ({ ...p, V0_V }))} />
          <ParamSlider label={bi('Frequency f', 'কম্পাঙ্ক f')} value={params.freq_Hz} min={10} max={200} step={5} unit="Hz" onChange={(freq_Hz) => setParams((p) => ({ ...p, freq_Hz }))} />
          <ParamSlider label={bi('Resistor R', 'রোধ R')} value={params.R_Ohm} min={5} max={100} step={1} unit="Ω" onChange={(R_Ohm) => setParams((p) => ({ ...p, R_Ohm }))} />
          <ParamSlider label={bi('Inductor L', 'আবেশক L')} value={params.L_mH} min={10} max={300} step={10} unit="mH" onChange={(L_mH) => setParams((p) => ({ ...p, L_mH }))} />
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setParams((p) => ({ ...p, includeCapacitor: !p.includeCapacitor }))}
              className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold ${
                params.includeCapacitor ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {params.includeCapacitor ? bi('RLC Active (C ON)', 'RLC সক্রিয় (C অন)') : bi('RL Only (C OFF)', 'শুধু RL (C অফ)')}
            </button>
          </div>
          {params.includeCapacitor && (
            <ParamSlider label={bi('Capacitor C', 'ধারক C')} value={params.C_uF} min={10} max={300} step={10} unit="μF" onChange={(C_uF) => setParams((p) => ({ ...p, C_uF }))} />
          )}
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[250px] w-full sm:h-[280px] block"
          aria-label="AC phasor diagram and dual-trace oscilloscope"
        />
      }
      graphs={
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setGraphView('scope')}
                className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${
                  graphView === 'scope' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                V(t) & I(t)
              </button>
              <button
                type="button"
                onClick={() => setGraphView('freq')}
                className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${
                  graphView === 'freq' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {bi('Z & X_L vs Freq', 'কম্পাঙ্ক বনাম Z')}
              </button>
            </div>
          </div>

          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {graphView === 'scope' ? (
                <LineChart data={result.waveform}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="deg" stroke={chart.axis} fontSize={11} unit="°" />
                  <YAxis stroke={chart.axis} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="V" stroke={chart.primary} strokeWidth={2.5} dot={false} name="v(t) V" />
                  <Line type="monotone" dataKey="I_scaled" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="i(t) scaled" />
                </LineChart>
              ) : (
                <LineChart data={result.freqResponse}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="freq" stroke={chart.axis} fontSize={11} unit="Hz" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="Ω" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="Z" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Impedance Z (Ω)" />
                  <Line type="monotone" dataKey="XL" stroke={chart.secondary} strokeWidth={2} dot={false} name="X_L (Ω)" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: 'V_rms (0.707 V₀)', value: result.Vrms.toFixed(2), unit: 'V', highlight: true },
        { label: 'V_avg Rectified (0.637 V₀)', value: result.VrectAvg.toFixed(2), unit: 'V' },
        { label: 'X_L / X_C', value: `${result.XL.toFixed(1)} / ${result.XC.toFixed(1)}`, unit: 'Ω' },
        { label: bi('Impedance Z', 'ইম্পিড্যান্স Z'), value: result.Z.toFixed(2), unit: 'Ω', highlight: true },
        { label: 'I_rms', value: result.Irms.toFixed(2), unit: 'A' },
        { label: bi('Power Factor cosφ', 'পাওয়ার ফ্যাক্টর'), value: result.powerFactor.toFixed(3), unit: '' },
        { label: bi('Avg Power P_avg', 'গড় ক্ষমতা P_avg'), value: result.P_avg.toFixed(2), unit: 'W' },
      ]}
      substitutions={[
        {
          label: 'RMS vs Rectified Avg',
          expression: `V₀/√2 = ${params.V0_V}/1.414  |  2V₀/π = ${(2 * params.V0_V).toFixed(0)}/3.142`,
          result: `${result.Vrms.toFixed(1)} V vs ${result.VrectAvg.toFixed(1)} V`,
        },
        ...(params.includeCapacitor
          ? [
              {
                label: 'Resonance Frequency f₀',
                expression: `1 / (2π√(LC))`,
                result: `${result.resonanceFreq_Hz.toFixed(1)} Hz`,
              },
            ]
          : []),
      ]}
    />
  );
};

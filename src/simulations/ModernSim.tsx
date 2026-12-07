import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bar,
  BarChart,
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
  calculateBohr,
  calculateNuclear,
  calculateQuantum,
  calculateRelativity,
  type BohrParams,
  type NuclearParams,
  type QuantumParams,
  type RelativityParams,
} from '../physics/modernPhysics';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

export const RelativitySim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-12');

  const [params, setParams] = useState<RelativityParams>({
    beta: 0.6,
    properLength_m: 100,
    properTime_s: 10,
    restMass_kg: 1,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [earthTime, setEarthTime] = useState(0);

  const result = useMemo(() => calculateRelativity(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setEarthTime((t) => t + dt);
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

    // Contracted spacecraft moving across top lane
    const shipLen = Math.max(22, (110 / result.gamma));
    const shipX = ((earthTime * (30 + params.beta * 140)) % (w + 140)) - 70;
    const shipY = 66;

    ctx.fillStyle = '#0EA5E9';
    ctx.beginPath();
    ctx.roundRect(shipX, shipY - 16, shipLen, 32, 10);
    ctx.fill();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(shipX + shipLen, shipY - 14);
    ctx.lineTo(shipX + shipLen + 16, shipY);
    ctx.lineTo(shipX + shipLen, shipY + 14);
    ctx.closePath();
    ctx.fill();

    // Two clocks: Earth Clock vs Ship Clock
    const shipTime = earthTime / result.gamma;
    const drawClock = (cx: number, cy: number, tVal: number, label: string, color: string) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.stroke();

      const ang = (tVal / 10) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * 26, cy + Math.sin(ang) * 26);
      ctx.stroke();

      ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${label}: ${tVal.toFixed(1)}s`, cx, cy + 50);
    };

    drawClock(w * 0.32, h - 78, earthTime, bi('Earth Clock', 'পৃথিবীর ঘড়ি'), '#10B981');
    drawClock(w * 0.68, h - 78, shipTime, bi('Ship Clock', 'যানের ঘড়ি'), '#F59E0B');

    ctx.textAlign = 'left';
    ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
    ctx.fillText(`v = ${params.beta.toFixed(2)}c  |  γ = ${result.gamma.toFixed(3)}  |  L = ${result.contractedLength_m.toFixed(1)} m`, 14, 22);
  }, [earthTime, params, result, prefs.theme, bi]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams({ beta: 0.6, properLength_m: 100, properTime_s: 10, restMass_kg: 1 });
        setEarthTime(0);
      }}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Speed Ratio v/c', 'বেগ অনুপাত v/c')} value={params.beta} min={0} max={0.99} step={0.01} unit="c" onChange={(beta) => setParams((p) => ({ ...p, beta }))} />
          <ParamSlider label={bi('Proper Length L₀', 'স্থির দৈর্ঘ্য L₀')} value={params.properLength_m} min={10} max={500} step={10} unit="m" onChange={(properLength_m) => setParams((p) => ({ ...p, properLength_m }))} />
          <ParamSlider label={bi('Proper Time Δt₀', 'প্রকৃত সময় Δt₀')} value={params.properTime_s} min={1} max={60} step={1} unit="s" onChange={(properTime_s) => setParams((p) => ({ ...p, properTime_s }))} />
          <ParamSlider label={bi('Rest Mass m₀', 'স্থির ভর m₀')} value={params.restMass_kg} min={0.5} max={20} step={0.5} unit="kg" onChange={(restMass_kg) => setParams((p) => ({ ...p, restMass_kg }))} />
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[260px] w-full sm:h-[290px] block" aria-label="Relativistic length contraction and time dilation canvas" />}
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Lorentz Factor γ & Contracted Length % vs v/c', 'বেগের সাথে γ ও সংকুচিত দৈর্ঘ্য %')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.gammaCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="beta" stroke={chart.axis} fontSize={11} unit="c" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="gamma" stroke={chart.primary} strokeWidth={2.5} dot={false} name="γ Factor" />
                <Line type="monotone" dataKey="contractedPct" stroke={chart.secondary} strokeWidth={2} dot={false} name="Length % (L/L₀)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: 'Lorentz Factor γ', value: result.gamma.toFixed(3), unit: '', highlight: true },
        { label: bi('Dilated Time Δt', 'প্রসারিত সময় Δt'), value: result.dilatedTime_s.toFixed(2), unit: 's', highlight: true },
        { label: bi('Contracted Length L', 'সংকুচিত দৈর্ঘ্য L'), value: result.contractedLength_m.toFixed(2), unit: 'm' },
        { label: bi('Kinetic Energy K', 'গতিশক্তি K'), value: result.kineticEnergy_PJ.toFixed(2), unit: 'PJ' },
      ]}
      substitutions={[
        {
          label: 'γ = 1 / √(1 − v²/c²)',
          expression: `1 / √(1 − ${params.beta.toFixed(2)}²)`,
          result: result.gamma.toFixed(3),
        },
      ]}
    />
  );
};

export const QuantumPhotoelectricSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-13');

  const [params, setParams] = useState<QuantumParams>({
    wavelength_nm: 380,
    workFunction_eV: 2.3,
    intensityPct: 70,
    collectorVoltage_V: 1.0,
    electronKE_eV: 100,
    comptonLambda_pm: 70,
    comptonAngleDeg: 90,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(0);
  const [graphKind, setGraphKind] = useState<'pe' | 'compton'>('pe');

  const result = useMemo(() => calculateQuantum(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setSimTime((t) => t + dt);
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

    // Metal plate left, collector right
    const plateX = 76;
    const collX = w - 68;
    ctx.fillStyle = '#64748B';
    ctx.fillRect(plateX - 10, 44, 16, h - 88);
    ctx.fillStyle = '#475569';
    ctx.fillRect(collX, 44, 14, h - 88);

    // Photon color from wavelength
    const hue = Math.round(((700 - Math.min(700, Math.max(200, params.wavelength_nm))) / 500) * 270);
    const photonCol = params.wavelength_nm < 380 ? '#A855F7' : `hsl(${hue}, 90%, 55%)`;

    // Incoming photons angled down onto metal plate
    const photonCount = Math.max(2, Math.round((params.intensityPct / 100) * 8));
    for (let i = 0; i < photonCount; i++) {
      const prog = ((simTime * 0.9 + i / photonCount) % 1);
      const px = plateX + 120 * (1 - prog);
      const py = 46 + ((i * 23) % (h - 110)) + (1 - prog) * -28;
      ctx.beginPath();
      ctx.arc(px, Math.max(30, py), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = photonCol;
      ctx.fill();
    }

    // Ejected photoelectrons only when photon energy > work function
    if (result.isEmitting && result.photocurrent_mA > 0.05) {
      const eCount = Math.max(2, Math.round((params.intensityPct / 100) * 9));
      const eSpeed = 0.5 + result.kMax_eV * 0.35;
      for (let i = 0; i < eCount; i++) {
        const prog = ((simTime * eSpeed + i / eCount) % 1);
        const ex = plateX + 12 + prog * (collX - plateX - 16);
        const ey = 66 + ((i * 29) % (h - 130));
        ctx.beginPath();
        ctx.arc(ex, ey, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.fill();
      }
    }

    ctx.fillStyle = result.isEmitting ? '#10B981' : '#EF4444';
    ctx.font = '700 12px "IBM Plex Mono", monospace';
    ctx.fillText(
      result.isEmitting
        ? bi(`E_photon = ${result.photonEnergy_eV.toFixed(2)} eV > φ (${params.workFunction_eV} eV) → Electrons Ejected!`, `ইলেকট্রন নির্গত হচ্ছে (E > φ)`)
        : bi(`Below Threshold! E_photon = ${result.photonEnergy_eV.toFixed(2)} eV < φ (${params.workFunction_eV} eV)`, `সূচনা কম্পাঙ্কের নিচে — কোনো ইলেকট্রন বের হবে না`),
      16,
      24
    );
  }, [params, result, simTime, prefs.theme, bi]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams({ wavelength_nm: 380, workFunction_eV: 2.3, intensityPct: 70, collectorVoltage_V: 1, electronKE_eV: 100, comptonLambda_pm: 70, comptonAngleDeg: 90 })}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Light Wavelength λ', 'আলোর তরঙ্গদৈর্ঘ্য λ')} value={params.wavelength_nm} min={180} max={750} step={10} unit="nm" onChange={(wavelength_nm) => setParams((p) => ({ ...p, wavelength_nm }))} />
          <ParamSlider label={bi('Work Function φ', 'কার্য-অপেক্ষক φ')} value={params.workFunction_eV} min={1.5} max={5.5} step={0.1} unit="eV" onChange={(workFunction_eV) => setParams((p) => ({ ...p, workFunction_eV }))} />
          <ParamSlider label={bi('Light Intensity', 'আলোর তীব্রতা')} value={params.intensityPct} min={10} max={100} step={5} unit="%" onChange={(intensityPct) => setParams((p) => ({ ...p, intensityPct }))} />
          <ParamSlider label={bi('Collector Voltage V', 'সংগ্রাহক বিভব V')} value={params.collectorVoltage_V} min={-4} max={4} step={0.2} unit="V" onChange={(collectorVoltage_V) => setParams((p) => ({ ...p, collectorVoltage_V }))} />
          <ParamSlider label={bi('Electron KE (de Broglie)', 'ইলেকট্রন শক্তি')} value={params.electronKE_eV} min={10} max={500} step={10} unit="eV" onChange={(electronKE_eV) => setParams((p) => ({ ...p, electronKE_eV }))} />
          <ParamSlider label={bi('Compton Scatter Angle θ', 'কম্পটন কোণ θ')} value={params.comptonAngleDeg} min={0} max={180} step={15} unit="°" onChange={(comptonAngleDeg) => setParams((p) => ({ ...p, comptonAngleDeg }))} />
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[260px] w-full sm:h-[290px] block" aria-label="Photoelectric effect photon emission canvas" />}
      graphs={
        <div className="space-y-2">
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-900">
            <button type="button" onClick={() => setGraphKind('pe')} className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${graphKind === 'pe' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'}`}>
              K_max vs Frequency
            </button>
            <button type="button" onClick={() => setGraphKind('compton')} className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${graphKind === 'compton' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'}`}>
              Compton Δλ vs θ
            </button>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {graphKind === 'pe' ? (
                <LineChart data={result.kMaxVsFreqCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="freq_THz" stroke={chart.axis} fontSize={11} unit="THz" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="eV" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="kMax_eV" stroke={chart.primary} strokeWidth={2.5} dot={false} name="K_max (eV)" />
                </LineChart>
              ) : (
                <LineChart data={result.comptonCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="angle" stroke={chart.axis} fontSize={11} unit="°" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="pm" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="shift_pm" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="Δλ (pm)" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Photon Energy E', 'ফোটন শক্তি E'), value: result.photonEnergy_eV.toFixed(2), unit: 'eV', highlight: true },
        { label: 'K_max', value: result.kMax_eV.toFixed(2), unit: 'eV', highlight: true },
        { label: bi('Stopping Voltage V_s', 'নিবৃত্তি বিভব V_s'), value: result.stoppingPotential_V.toFixed(2), unit: 'V' },
        { label: bi('Photocurrent', 'ফটোপ্রবাহ'), value: result.photocurrent_mA.toFixed(2), unit: 'mA' },
        { label: 'de Broglie λ = h/p', value: result.deBroglie_pm.toFixed(1), unit: 'pm' },
        { label: 'Compton Δλ', value: result.comptonShift_pm.toFixed(3), unit: 'pm' },
      ]}
      substitutions={[
        {
          label: 'Photoelectric: K_max = hf − φ',
          expression: `${result.photonEnergy_eV.toFixed(2)} eV − ${params.workFunction_eV} eV`,
          result: `${result.kMax_eV.toFixed(2)} eV`,
        },
      ]}
    />
  );
};

export const BohrAtomSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-14');

  const [params, setParams] = useState<BohrParams>({ Z: 1, nInitial: 3, nFinal: 2 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [angle, setAngle] = useState(0);

  const result = useMemo(() => calculateBohr(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setAngle((a) => (a + dt * 2.5) % (Math.PI * 2));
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

    const cx = w * 0.36;
    const cy = h / 2;
    const maxR = Math.min(cx - 24, h * 0.42);

    // Nucleus
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#EF4444';
    ctx.fill();

    // Orbits n = 1..5
    for (let n = 1; n <= 5; n++) {
      const r = (n / 5) * maxR;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle =
        n === params.nFinal
          ? '#10B981'
          : n === params.nInitial
            ? '#F59E0B'
            : dark ? '#1E293B' : '#CBD5E1';
      ctx.lineWidth = n === params.nFinal || n === params.nInitial ? 2 : 1;
      ctx.stroke();
    }

    // Orbiting electron at nFinal
    const er = (Math.min(5, params.nFinal) / 5) * maxR;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * er, cy + Math.sin(angle) * er, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();

    // Energy Ladder on right side
    const lx = w * 0.66;
    const lw = w * 0.28;
    result.levels.slice(0, 5).forEach((lvl) => {
      const y = 38 + ((0 - lvl.energy_eV) / (13.6 * params.Z * params.Z)) * (h - 76);
      ctx.strokeStyle = lvl.n === params.nFinal ? '#10B981' : dark ? '#475569' : '#64748B';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lx, y);
      ctx.lineTo(lx + lw, y);
      ctx.stroke();
      ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
      ctx.font = '600 10px monospace';
      ctx.fillText(`n=${lvl.n} (${lvl.energy_eV} eV)`, lx + 4, y - 4);
    });

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(
      params.nInitial === params.nFinal
        ? 'Select different n_i and n_f'
        : `${result.isEmission ? 'Emission' : 'Absorption'}: λ = ${result.photonWavelength_nm.toFixed(1)} nm (${result.seriesName})`,
      14,
      20
    );
  }, [params, result, angle, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams({ Z: 1, nInitial: 3, nFinal: 2 })}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            {([
              { z: 1, label: 'H (Z=1)' },
              { z: 2, label: 'He⁺ (Z=2)' },
              { z: 3, label: 'Li²⁺ (Z=3)' },
            ]).map((item) => (
              <button
                key={item.z}
                type="button"
                onClick={() => setParams((p) => ({ ...p, Z: item.z }))}
                className={`min-h-[38px] rounded-lg border text-xs font-medium ${
                  params.Z === item.z
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <ParamSlider label={bi('Initial Level nᵢ', 'প্রাথমিক স্তর nᵢ')} value={params.nInitial} min={1} max={6} step={1} unit="" onChange={(nInitial) => setParams((p) => ({ ...p, nInitial }))} />
          <ParamSlider label={bi('Final Level n_f', 'চূড়ান্ত স্তর n_f')} value={params.nFinal} min={1} max={6} step={1} unit="" onChange={(nFinal) => setParams((p) => ({ ...p, nFinal }))} />
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[260px] w-full sm:h-[290px] block" aria-label="Bohr atom orbit and energy levels canvas" />}
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Quantized Orbit Energies Eₙ (eV)', 'শক্তিস্তরের মান Eₙ (eV)')}
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.levels}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="n" stroke={chart.axis} fontSize={11} />
                <YAxis stroke={chart.axis} fontSize={11} unit="eV" />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Bar dataKey="energy_eV" fill={chart.primary} name="Energy (eV)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Transition ΔE', 'শক্তি ব্যবধান ΔE'), value: result.deltaE_eV.toFixed(2), unit: 'eV', highlight: true },
        { label: bi('Photon Wavelength λ', 'ফোটন তরঙ্গদৈর্ঘ্য λ'), value: result.photonWavelength_nm.toFixed(1), unit: 'nm', highlight: true },
        { label: bi('Spectral Series', 'বর্ণালি শ্রেণি'), value: result.seriesName },
        { label: bi('Final Radius r_f', 'চূড়ান্ত ব্যাসার্ধ r_f'), value: result.rFinal_pm.toFixed(1), unit: 'pm' },
      ]}
      substitutions={[
        {
          label: 'Photon Energy: ΔE = |Eᵢ − E_f|',
          expression: `|(${result.eInitial_eV.toFixed(2)}) − (${result.eFinal_eV.toFixed(2)})|`,
          result: `${result.deltaE_eV.toFixed(2)} eV`,
        },
      ]}
    />
  );
};

export const NuclearDecaySim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-15');

  const [params, setParams] = useState<NuclearParams>({
    N0: 200,
    halfLife_s: 8,
    time_s: 0,
    Z_protons: 2,
    A_massNumber: 4,
    actualMass_u: 4.002603,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(() => calculateNuclear(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setParams((p) => ({ ...p, time_s: p.time_s > p.halfLife_s * 5 ? 0 : p.time_s + dt }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, speed]);

  // Deterministic stochastic decay thresholds per nucleus for smooth scrubbing & playback
  const decayTimes = useMemo(() => {
    const lambda = Math.LN2 / params.halfLife_s;
    return Array.from({ length: 200 }, (_, i) => {
      const pseudoRand = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
      return -Math.log(Math.max(0.001, pseudoRand)) / lambda;
    });
  }, [params.halfLife_s]);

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

    const cols = 20;
    const rows = 10;
    const padX = 28;
    const padY = 40;
    const cellW = (w - padX * 2) / cols;
    const cellH = (h - padY - 24) / rows;

    let alive = 0;
    for (let i = 0; i < 200; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = padX + (col + 0.5) * cellW;
      const cy = padY + (row + 0.5) * cellH;
      const decayed = params.time_s >= decayTimes[i];
      if (!decayed) alive++;

      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(cellW, cellH) * 0.34, 0, Math.PI * 2);
      ctx.fillStyle = decayed ? (dark ? '#334155' : '#CBD5E1') : '#0EA5E9';
      ctx.fill();
    }

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(`t = ${params.time_s.toFixed(1)}s  |  Undecayed (blue): ${alive}/200  |  Theoretical: ${result.remainingN.toFixed(0)}`, 16, 22);
  }, [params.time_s, decayTimes, result.remainingN, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams((p) => ({ ...p, time_s: 0, halfLife_s: 8 }))}
      onStepForward={() => setParams((p) => ({ ...p, time_s: p.time_s + 1 }))}
      speed={speed}
      onChangeSpeed={setSpeed}
      simTime={params.time_s}
      maxTimeline={params.halfLife_s * 5}
      onScrubTime={(time_s) => setParams((p) => ({ ...p, time_s }))}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Half-Life T₁/₂', 'অর্ধায়ু T₁/₂')} value={params.halfLife_s} min={2} max={30} step={1} unit="s" onChange={(halfLife_s) => setParams((p) => ({ ...p, halfLife_s }))} />
          <ParamSlider label={bi('Elapsed Time t', 'সময় t')} value={params.time_s} min={0} max={40} step={0.5} unit="s" onChange={(time_s) => setParams((p) => ({ ...p, time_s }))} />
          <div className="border-t border-slate-200 pt-3 dark:border-slate-800 space-y-2">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Isotope Binding Energy Preset', 'নিউক্লীয় বন্ধন শক্তি প্রিসেট')}
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[
                { label: 'He-4', Z: 2, A: 4, M: 4.002603 },
                { label: 'C-12', Z: 6, A: 12, M: 12.0 },
                { label: 'Fe-56', Z: 26, A: 56, M: 55.9349 },
              ].map((iso) => (
                <button
                  key={iso.label}
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, Z_protons: iso.Z, A_massNumber: iso.A, actualMass_u: iso.M }))}
                  className={`min-h-[36px] rounded-lg border text-xs font-medium ${
                    params.A_massNumber === iso.A
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {iso.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[260px] w-full sm:h-[290px] block" aria-label="Radioactive nucleus decay grid" />}
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Exponential Decay Curve N(t) = N₀e^(−λt)', 'সূচকীয় ক্ষয় রেখা N(t)')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.decayCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="t" stroke={chart.axis} fontSize={11} unit="s" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="N" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Remaining N" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Remaining N(t)', 'অবশিষ্ট নিউক্লিয়াস N'), value: result.remainingN.toFixed(1), unit: '', highlight: true },
        { label: bi('Decay Constant λ', 'ক্ষয় ধ্রুবক λ'), value: result.lambda.toFixed(4), unit: 's⁻¹' },
        { label: bi('Activity A = λN', 'সক্রিয়তা A'), value: result.activity_Bq.toFixed(2), unit: 'Bq' },
        { label: bi('Mean Life τ', 'গড় আয়ু τ'), value: result.meanLife_s.toFixed(2), unit: 's' },
        { label: bi('Mass Defect Δm', 'ভর ত্রুটি Δm'), value: result.massDefect_u.toFixed(4), unit: 'u' },
        { label: bi('BE / Nucleon', 'নিউক্লিয়ন প্রতি BE'), value: result.bePerNucleon_MeV.toFixed(2), unit: 'MeV', highlight: true },
      ]}
      substitutions={[
        {
          label: 'Decay Law: N = N₀e^(−λt)',
          expression: `200 × e^(−${result.lambda.toFixed(3)} × ${params.time_s.toFixed(1)})`,
          result: `${result.remainingN.toFixed(1)}`,
        },
      ]}
    />
  );
};

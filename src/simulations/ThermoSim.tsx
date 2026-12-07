import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Area,
  AreaChart,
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
  calculateThermodynamics,
  convertTemperature,
  type ThermoParams,
  type ThermoProcess,
} from '../physics/thermodynamics';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

const DEFAULT_PARAMS: ThermoParams = {
  process: 'isothermal',
  moles: 1.0,
  P1: 120,
  V1: 8,
  V2: 18,
  gamma: 1.4,
  T_hot: 600,
  T_cold: 300,
  realMode: false,
  heatLossFraction: 0.15,
};

export const ThermoSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-01');

  const [params, setParams] = useState<ThermoParams>(DEFAULT_PARAMS);
  const [compareParams, setCompareParams] = useState<ThermoParams | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'piston' | 'engine' | 'scale'>('piston');
  const [graphKind, setGraphKind] = useState<'pv' | 'tv' | 'engine'>('pv');
  const [celsius, setCelsius] = useState(27);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number }>>(
    Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 37) % 90 + 5) / 100,
      y: ((i * 53) % 80 + 10) / 100,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.4 + (i % 5) * 0.15)),
      vy: ((i % 3 === 0 ? 1 : -1) * (0.4 + (i % 4) * 0.15)),
    }))
  );

  const result = useMemo(() => calculateThermodynamics(params), [params]);
  const compareResult = useMemo(
    () => (compareParams ? calculateThermodynamics(compareParams) : null),
    [compareParams]
  );
  const tempConv = useMemo(() => convertTemperature(celsius), [celsius]);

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

  // Render piston + particles or Carnot energy flow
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
    ctx.clearRect(0, 0, w, h);

    const dark = prefs.theme === 'dark';
    ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
    ctx.fillRect(0, 0, w, h);

    const progress = 0.5 - 0.5 * Math.cos((simTime / 10) * Math.PI * 2);

    if (activeTab === 'piston') {
      const currV = params.process === 'isochoric'
        ? params.V1
        : params.V1 + progress * (params.V2 - params.V1);
      const fracV = Math.min(1, Math.max(0.2, currV / 30));

      const cylX = w * 0.14;
      const cylY = h * 0.16;
      const cylW = w * 0.72;
      const cylH = h * 0.68;
      const pistonX = cylX + cylW * fracV;

      // Gas chamber background tinted by temperature
      const tempRatio = Math.min(1, Math.max(0, (result.T2 - 200) / 800));
      const rCol = Math.round(56 + tempRatio * 185);
      const gCol = Math.round(189 - tempRatio * 100);
      const bCol = Math.round(248 - tempRatio * 180);
      ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${dark ? 0.16 : 0.14})`;
      ctx.fillRect(cylX, cylY, pistonX - cylX, cylH);

      // Particles
      const speedScale = Math.sqrt(Math.max(100, result.T2) / 300) * (isPlaying ? 0.015 * speed : 0);
      for (const p of particlesRef.current) {
        p.x += p.vx * speedScale;
        p.y += p.vy * speedScale;
        if (p.x < 0.03) { p.x = 0.03; p.vx = Math.abs(p.vx); }
        if (p.x > 0.97) { p.x = 0.97; p.vx = -Math.abs(p.vx); }
        if (p.y < 0.04) { p.y = 0.04; p.vy = Math.abs(p.vy); }
        if (p.y > 0.96) { p.y = 0.96; p.vy = -Math.abs(p.vy); }

        const px = cylX + p.x * Math.max(24, pistonX - cylX - 8) + 4;
        const py = cylY + p.y * (cylH - 8) + 4;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
        ctx.fill();
      }

      // Cylinder outline
      ctx.strokeStyle = dark ? '#475569' : '#334155';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cylX + cylW, cylY);
      ctx.lineTo(cylX, cylY);
      ctx.lineTo(cylX, cylY + cylH);
      ctx.lineTo(cylX + cylW, cylY + cylH);
      ctx.stroke();

      // Piston head + rod
      ctx.fillStyle = dark ? '#64748B' : '#475569';
      ctx.fillRect(pistonX, cylY + 2, 14, cylH - 4);
      ctx.fillRect(pistonX + 14, cylY + cylH / 2 - 6, cylX + cylW + 25 - pistonX, 12);

      // Readout labels on canvas
      ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
      ctx.font = '600 12px "IBM Plex Mono", monospace';
      ctx.fillText(`V = ${currV.toFixed(1)} L`, cylX + 10, cylY + 22);
      ctx.fillText(`T₁ = ${result.T1.toFixed(0)} K → T₂ = ${result.T2.toFixed(0)} K`, cylX + 10, h - 14);
    } else if (activeTab === 'engine') {
      // Heat Engine Flow Diagram
      const cx = w / 2;
      const boxW = Math.min(200, w * 0.44);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(cx - boxW / 2, 18, boxW, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`Hot Source  T₁ = ${params.T_hot} K`, cx, 43);

      // Engine wheel
      const ey = h / 2;
      ctx.beginPath();
      ctx.arc(cx, ey, 34, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? '#38BDF8' : '#0284C7';
      ctx.lineWidth = 4;
      ctx.stroke();
      const rot = (simTime / 2) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, ey);
      ctx.lineTo(cx + Math.cos(rot) * 28, ey + Math.sin(rot) * 28);
      ctx.stroke();

      // Cold Sink
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(cx - boxW / 2, h - 60, boxW, 42);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(`Cold Sink  T₂ = ${params.T_cold} K`, cx, h - 35);

      // Energy Arrows
      ctx.fillStyle = dark ? '#FBBF24' : '#D97706';
      ctx.fillText(`Q₁ = 1000 J ↓`, cx + 70, 86);
      ctx.fillStyle = dark ? '#34D399' : '#059669';
      ctx.textAlign = 'left';
      ctx.fillText(`W = ${result.W_engine.toFixed(0)} J →`, cx + 48, ey + 4);
      ctx.fillStyle = dark ? '#94A3B8' : '#475569';
      ctx.textAlign = 'center';
      ctx.fillText(`Q₂ = ${result.Q_out_engine.toFixed(0)} J ↓`, cx + 70, h - 74);
      ctx.textAlign = 'left';
    } else {
      // Temperature scale comparison bars
      const bars = [
        { label: 'Celsius (°C)', val: `${tempConv.C.toFixed(1)} °C`, ratio: (tempConv.C + 273.15) / 673.15, color: '#0EA5E9' },
        { label: 'Fahrenheit (°F)', val: `${tempConv.F.toFixed(1)} °F`, ratio: (tempConv.C + 273.15) / 673.15, color: '#F59E0B' },
        { label: 'Kelvin (K)', val: `${tempConv.K.toFixed(2)} K`, ratio: tempConv.K / 673.15, color: '#10B981' },
      ];
      bars.forEach((b, idx) => {
        const y = 44 + idx * 66;
        ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
        ctx.font = '600 13px sans-serif';
        ctx.fillText(`${b.label}: ${b.val}`, 24, y);
        ctx.fillStyle = dark ? '#1E293B' : '#E2E8F0';
        ctx.fillRect(24, y + 10, w - 48, 18);
        ctx.fillStyle = b.color;
        ctx.fillRect(24, y + 10, Math.max(8, Math.min(1, b.ratio) * (w - 48)), 18);
      });
    }
  }, [simTime, activeTab, params, result, prefs.theme, isPlaying, speed, tempConv]);

  const controls = (
    <div className="space-y-4">
      {/* Sub-mode tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
        {(
          [
            { id: 'piston', label: bi('Gas Piston', 'গ্যাস পিস্টন') },
            { id: 'engine', label: bi('Heat Engine', 'তাপ ইঞ্জিন') },
            { id: 'scale', label: bi('T-Scale', 'স্কেল') },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setActiveTab(m.id)}
            className={`min-h-[36px] rounded-md px-2 text-xs font-medium transition-colors ${
              activeTab === m.id
                ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {activeTab === 'scale' ? (
        <ParamSlider
          label={bi('Celsius Temperature', 'সেলসিয়াস তাপমাত্রা')}
          value={celsius}
          min={-273.15}
          max={400}
          step={1}
          unit="°C"
          onChange={setCelsius}
        />
      ) : (
        <>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
              {bi('Thermodynamic Process', 'তাপগতীয় প্রক্রিয়া')}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'isothermal', label: bi('Isothermal', 'সমতাপীয়') },
                  { id: 'isobaric', label: bi('Isobaric', 'সমচাপীয়') },
                  { id: 'isochoric', label: bi('Isochoric', 'সমআয়তন') },
                  { id: 'adiabatic', label: bi('Adiabatic', 'রুদ্ধতাপীয়') },
                ] as Array<{ id: ThermoProcess; label: string }>
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setParams((prev) => ({ ...prev, process: p.id }))}
                  className={`min-h-[38px] rounded-lg border px-2 text-xs font-medium transition-colors ${
                    params.process === p.id
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <ParamSlider
            label={bi('Moles (n)', 'মোল সংখ্যা (n)')}
            value={params.moles}
            min={0.5}
            max={4}
            step={0.1}
            unit="mol"
            onChange={(moles) => setParams((p) => ({ ...p, moles }))}
          />
          <ParamSlider
            label={bi('Initial Pressure P₁', 'প্রাথমিক চাপ P₁')}
            value={params.P1}
            min={50}
            max={400}
            step={5}
            unit="kPa"
            onChange={(P1) => setParams((p) => ({ ...p, P1 }))}
          />
          <ParamSlider
            label={bi('Initial Volume V₁', 'প্রাথমিক আয়তন V₁')}
            value={params.V1}
            min={2}
            max={20}
            step={1}
            unit="L"
            onChange={(V1) => setParams((p) => ({ ...p, V1 }))}
          />
          <ParamSlider
            label={params.process === 'isochoric' ? bi('Target Pressure Ratio', 'চাপ অনুপাত') : bi('Final Volume V₂', 'চূড়ান্ত আয়তন V₂')}
            value={params.V2}
            min={3}
            max={28}
            step={1}
            unit={params.process === 'isochoric' ? '×' : 'L'}
            onChange={(V2) => setParams((p) => ({ ...p, V2 }))}
          />
          <ParamSlider
            label={bi('Source T₁ (Carnot)', 'উৎসের তাপমাত্রা T₁')}
            value={params.T_hot}
            min={350}
            max={1200}
            step={10}
            unit="K"
            onChange={(T_hot) => setParams((p) => ({ ...p, T_hot, T_cold: Math.min(p.T_cold, T_hot - 20) }))}
          />
          <ParamSlider
            label={bi('Sink T₂ (Carnot)', 'গ্রাহকের তাপমাত্রা T₂')}
            value={params.T_cold}
            min={150}
            max={params.T_hot - 20}
            step={10}
            unit="K"
            onChange={(T_cold) => setParams((p) => ({ ...p, T_cold }))}
          />

          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <div>
              <div className="text-xs font-medium text-slate-900 dark:text-white">
                {bi('Ideal vs Real Mode', 'আদর্শ বনাম বাস্তব মোড')}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {params.realMode ? bi('Includes heat loss', 'সীমিত তাপক্ষয় সক্রিয়') : bi('Ideal reversible', 'আদর্শ প্রত্যাবর্তী')}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setParams((p) => ({ ...p, realMode: !p.realMode }))}
              className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold ${
                params.realMode
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200'
              }`}
            >
              {params.realMode ? bi('Real', 'বাস্তব') : bi('Ideal', 'আদর্শ')}
            </button>
          </div>
        </>
      )}

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={() =>
            setCompareParams((c) => (c ? null : { ...params, process: params.process === 'isothermal' ? 'adiabatic' : 'isothermal' }))
          }
          className="w-full min-h-[40px] rounded-lg border border-slate-300 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {compareParams
            ? bi('Clear Compare B', 'তুলনা B মুছুন')
            : bi('Snapshot as Compare A/B', 'তুলনা A/B স্ন্যাপশট')}
        </button>
      </div>
    </div>
  );

  const stage = (
    <canvas
      ref={canvasRef}
      className="h-[260px] w-full sm:h-[300px] block"
      aria-label="Thermodynamics piston and Carnot engine simulation canvas"
    />
  );

  const graphs = (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          {(
            [
              { id: 'pv', label: 'P–V' },
              { id: 'tv', label: 'T–V' },
              { id: 'engine', label: bi('Energy Flow', 'শক্তি প্রবাহ') },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGraphKind(g.id)}
              className={`min-h-[34px] rounded-md px-3 text-xs font-medium ${
                graphKind === g.id
                  ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          {graphKind === 'pv'
            ? bi('Shaded area under P–V = Work ΔW (J)', 'P–V রেখার নিচের ক্ষেত্রফল = কাজ ΔW')
            : graphKind === 'tv'
              ? bi('Temperature variation vs volume', 'আয়তনের সাথে তাপমাত্রার পরিবর্তন')
              : bi('Per 1000 J heat input Q₁', 'প্রতি 1000 J তাপ গ্রহণে')}
        </span>
      </div>

      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {graphKind === 'pv' ? (
            <AreaChart data={result.pvCurve}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
              <XAxis dataKey="V" stroke={chart.axis} fontSize={11} unit=" L" />
              <YAxis stroke={chart.axis} fontSize={11} unit=" kPa" />
              <Tooltip
                contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }}
              />
              <Area type="monotone" dataKey="P" stroke={chart.primary} fill={chart.primary} fillOpacity={0.22} strokeWidth={2.5} name="P (kPa)" />
              {compareResult && (
                <Area type="monotone" data={compareResult.pvCurve} dataKey="P" stroke={chart.secondary} fill="none" strokeWidth={2} strokeDasharray="4 4" name="Compare B P (kPa)" />
              )}
            </AreaChart>
          ) : graphKind === 'tv' ? (
            <LineChart data={result.pvCurve}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
              <XAxis dataKey="V" stroke={chart.axis} fontSize={11} unit=" L" />
              <YAxis stroke={chart.axis} fontSize={11} unit=" K" />
              <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
              <Line type="monotone" dataKey="T" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="T (K)" />
            </LineChart>
          ) : (
            <BarChart
              data={[
                { name: 'Q₁ (In)', value: Math.round(result.Q_in_engine) },
                { name: 'Work W', value: Math.round(result.W_engine) },
                { name: 'Q₂ (Out)', value: Math.round(result.Q_out_engine) },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
              <XAxis dataKey="name" stroke={chart.axis} fontSize={11} />
              <YAxis stroke={chart.axis} fontSize={11} unit=" J" />
              <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
              <Bar dataKey="value" fill={chart.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams(DEFAULT_PARAMS);
        setCompareParams(null);
        setSimTime(0);
      }}
      onStepForward={() => setSimTime((t) => (t + 0.5) % 10)}
      speed={speed}
      onChangeSpeed={setSpeed}
      simTime={simTime}
      onScrubTime={setSimTime}
      controls={controls}
      stage={stage}
      graphs={graphs}
      metrics={[
        { label: bi('Initial Temp T₁', 'প্রাথমিক তাপমাত্রা T₁'), value: result.T1.toFixed(1), unit: 'K' },
        { label: bi('Final Pressure P₂', 'চূড়ান্ত চাপ P₂'), value: result.P2.toFixed(1), unit: 'kPa' },
        { label: bi('Final Temp T₂', 'চূড়ান্ত তাপমাত্রা T₂'), value: result.T2.toFixed(1), unit: 'K' },
        { label: bi('Work Done ΔW', 'কৃত কাজ ΔW'), value: result.work.toFixed(1), unit: 'J', highlight: true },
        { label: bi('Internal Energy ΔU', 'অভ্যন্তরীণ শক্তি ΔU'), value: result.deltaU.toFixed(1), unit: 'J' },
        { label: bi('Heat ΔQ', 'তাপ ΔQ'), value: result.deltaQ.toFixed(1), unit: 'J', highlight: true },
        { label: bi('Carnot Efficiency η', 'কার্নো দক্ষতা η'), value: (result.effectiveEfficiency * 100).toFixed(1), unit: '%' },
      ]}
      substitutions={[
        {
          label: 'First Law: ΔQ = ΔU + ΔW',
          expression: `${result.deltaU.toFixed(1)} + ${result.work.toFixed(1)}`,
          result: `${result.deltaQ.toFixed(1)} J`,
        },
        {
          label: 'Carnot Limit: η = 1 − T₂/T₁',
          expression: `1 − ${params.T_cold}/${params.T_hot}`,
          result: `${(result.carnotEfficiency * 100).toFixed(1)}%`,
        },
      ]}
    />
  );
};

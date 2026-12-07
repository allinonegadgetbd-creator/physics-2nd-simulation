import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getSimulationById } from '../data/curriculumSimulations';
import {
  calculateBridgeLab,
  calculateDCCircuit,
  type BridgeParams,
  type CircuitTopology,
  type DCCircuitParams,
} from '../physics/currentElectricity';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

const DEFAULT_DC: DCCircuitParams = {
  emf: 12,
  internalR: 1.0,
  R1: 2,
  R2: 3,
  R3: 6,
  topology: 'mixed',
  switchClosed: true,
  wireResistivity_nOhmM: 17,
  wireLength_m: 10,
  wireArea_mm2: 1.0,
  duration_s: 30,
};

export const DCCircuitSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-04');

  const [params, setParams] = useState<DCCircuitParams>(DEFAULT_DC);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [phase, setPhase] = useState(0);
  const [showElectronFlow, setShowElectronFlow] = useState(true);

  const result = useMemo(() => calculateDCCircuit(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed;
      last = now;
      setPhase((p) => (p + dt * Math.max(0.2, result.I_total)) % 100);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, speed, result.I_total]);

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

    // Draw clean circuit loop
    const padX = w * 0.14;
    const padY = h * 0.18;
    const loopW = w - padX * 2;
    const loopH = h - padY * 2;

    ctx.strokeStyle = dark ? '#475569' : '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(padX, padY, loopW, loopH);

    // Battery on left edge
    const batY = h / 2;
    ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
    ctx.fillRect(padX - 18, batY - 22, 36, 44);
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(padX - 16, batY - 8);
    ctx.lineTo(padX + 16, batY - 8);
    ctx.stroke();
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(padX - 9, batY + 8);
    ctx.lineTo(padX + 9, batY + 8);
    ctx.stroke();

    // Switch break on bottom edge
    if (!params.switchClosed) {
      ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
      ctx.fillRect(w / 2 - 18, padY + loopH - 8, 36, 16);
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 16, padY + loopH);
      ctx.lineTo(w / 2 + 12, padY + loopH - 14);
      ctx.stroke();
    }

    // Glowing resistor/bulb boxes on top edge
    result.branches.forEach((b, idx) => {
      const bx = padX + ((idx + 1) / 4) * loopW;
      const by = padY;
      const glow = Math.min(1, b.P / 25);
      ctx.beginPath();
      ctx.arc(bx, by, 18, 0, Math.PI * 2);
      ctx.fillStyle = glow > 0.02
        ? `rgba(251, 191, 36, ${0.22 + glow * 0.72})`
        : dark ? '#1E293B' : '#E2E8F0';
      ctx.fill();
      ctx.strokeStyle = glow > 0.02 ? '#F59E0B' : dark ? '#64748B' : '#475569';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = dark ? '#F8FAFC' : '#0F172A';
      ctx.font = '600 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${b.label}:${b.R}Ω`, bx, by - 25);
      ctx.fillText(`${b.I.toFixed(2)}A`, bx, by + 34);
    });

    // Animated charge dots around loop
    if (params.switchClosed && result.I_total > 0.01) {
      const perimeter = 2 * (loopW + loopH);
      const count = 18;
      for (let i = 0; i < count; i++) {
        const dir = showElectronFlow ? -1 : 1;
        let d = (((i / count) * perimeter + dir * phase * 24) % perimeter + perimeter) % perimeter;
        let cx = padX;
        let cy = padY;
        if (d < loopW) {
          cx = padX + d;
          cy = padY;
        } else if (d < loopW + loopH) {
          cx = padX + loopW;
          cy = padY + (d - loopW);
        } else if (d < 2 * loopW + loopH) {
          cx = padX + loopW - (d - loopW - loopH);
          cy = padY + loopH;
        } else {
          cx = padX;
          cy = padY + loopH - (d - 2 * loopW - loopH);
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = showElectronFlow ? '#38BDF8' : '#F59E0B';
        ctx.fill();
      }
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(
      showElectronFlow
        ? bi('Blue dots: Electron flow (− to +)', 'নীল কণা: ইলেকট্রন প্রবাহ (− থেকে +)')
        : bi('Amber dots: Conventional current (+ to −)', 'কমলা কণা: প্রচলিত প্রবাহ (+ থেকে −)'),
      16,
      h - 14
    );
  }, [params, result, phase, showElectronFlow, prefs.theme, bi]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams(DEFAULT_DC)}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            {(['series', 'parallel', 'mixed'] as CircuitTopology[]).map((top) => (
              <button
                key={top}
                type="button"
                onClick={() => setParams((p) => ({ ...p, topology: top }))}
                className={`min-h-[38px] rounded-lg border text-xs font-medium capitalize ${
                  params.topology === top
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {top}
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setParams((p) => ({ ...p, switchClosed: !p.switchClosed }))}
              className={`flex-1 min-h-[40px] rounded-lg text-xs font-semibold ${
                params.switchClosed
                  ? 'bg-emerald-600 text-white'
                  : 'bg-rose-600 text-white'
              }`}
            >
              {params.switchClosed ? bi('Switch: ON', 'সুইচ: অন') : bi('Switch: OFF', 'সুইচ: অফ')}
            </button>
            <button
              type="button"
              onClick={() => setShowElectronFlow((s) => !s)}
              className="flex-1 min-h-[40px] rounded-lg border border-slate-300 px-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {showElectronFlow ? bi('Electrons', 'ইলেকট্রন') : bi('Conventional', 'প্রচলিত')}
            </button>
          </div>

          <ParamSlider label={bi('Battery EMF ε', 'তড়িৎচালক বল ε')} value={params.emf} min={1.5} max={24} step={0.5} unit="V" onChange={(emf) => setParams((p) => ({ ...p, emf }))} />
          <ParamSlider label={bi('Internal Resistance r', 'অভ্যন্তরীণ রোধ r')} value={params.internalR} min={0} max={5} step={0.2} unit="Ω" onChange={(internalR) => setParams((p) => ({ ...p, internalR }))} />
          <ParamSlider label="R₁" value={params.R1} min={1} max={30} step={1} unit="Ω" onChange={(R1) => setParams((p) => ({ ...p, R1 }))} />
          <ParamSlider label="R₂" value={params.R2} min={1} max={30} step={1} unit="Ω" onChange={(R2) => setParams((p) => ({ ...p, R2 }))} />
          <ParamSlider label="R₃" value={params.R3} min={1} max={30} step={1} unit="Ω" onChange={(R3) => setParams((p) => ({ ...p, R3 }))} />
          <ParamSlider label={bi('Wire Length L (ρL/A)', 'তারের দৈর্ঘ্য L')} value={params.wireLength_m} min={1} max={50} step={1} unit="m" onChange={(wireLength_m) => setParams((p) => ({ ...p, wireLength_m }))} />
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[300px] block"
          aria-label="DC circuit electron and conventional current simulation"
        />
      }
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Terminal Voltage V = ε − Ir & Load Power vs Current', 'প্রান্তীয় বিভব V ও লোড ক্ষমতা বনাম প্রবাহ I')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.viCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="I" stroke={chart.axis} fontSize={11} unit=" A" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="V_terminal" stroke={chart.primary} strokeWidth={2.5} dot={false} name="V_term (V)" />
                <Line type="monotone" dataKey="P_load" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="Load Power (W)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('External R_eq', 'বহিঃস্থ তুল্য রোধ'), value: result.Req_ext.toFixed(2), unit: 'Ω' },
        { label: bi('Total Current I', 'মোট প্রবাহ I'), value: result.I_total.toFixed(2), unit: 'A', highlight: true },
        { label: bi('Terminal Voltage V', 'প্রান্তীয় বিভব V'), value: result.V_terminal.toFixed(2), unit: 'V', highlight: true },
        { label: bi('Load Power P', 'লোড ক্ষমতা P'), value: result.P_total.toFixed(2), unit: 'W' },
        { label: bi('Internal Loss I²r', 'অভ্যন্তরীণ অপচয়'), value: result.P_internal_loss.toFixed(2), unit: 'W' },
        { label: bi('Wire R = ρL/A', 'তারের রোধ'), value: result.wireResistance_Ohm.toFixed(3), unit: 'Ω' },
      ]}
      substitutions={[
        {
          label: 'Circuit Current: I = ε / (R_eq + r)',
          expression: `${params.emf} / (${result.Req_ext.toFixed(2)} + ${params.internalR})`,
          result: `${result.I_total.toFixed(2)} A`,
        },
        {
          label: 'Terminal Voltage: V_term = ε − Ir',
          expression: `${params.emf} − (${result.I_total.toFixed(2)} × ${params.internalR})`,
          result: `${result.V_terminal.toFixed(2)} V`,
        },
      ]}
    />
  );
};

const DEFAULT_BRIDGE: BridgeParams = {
  mode: 'meter-bridge',
  knownR: 10,
  trueUnknownX: 15,
  jockeyPosCm: 50,
  E1_V: 1.5,
  E2_V: 1.2,
  driverV: 4.0,
  wireLengthCm: 100,
  sensitivity: 2,
  leastCountCm: 0.1,
  repeatedReadingsCm: [59.8, 60.0, 60.2],
};

export const MeterBridgeSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-05');

  const [params, setParams] = useState<BridgeParams>(DEFAULT_BRIDGE);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(() => calculateBridgeLab(params), [params]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

    // Galvanometer dial at top center
    const gx = w / 2;
    const gy = 98;
    ctx.beginPath();
    ctx.arc(gx, gy, 48, Math.PI, 0);
    ctx.strokeStyle = dark ? '#475569' : '#334155';
    ctx.lineWidth = 3;
    ctx.stroke();

    const needleAngle = -Math.PI / 2 + result.galvanometerDeflection * (Math.PI / 2.4);
    const isNull = Math.abs(result.galvanometerDeflection) < 0.04;
    ctx.strokeStyle = isNull ? '#10B981' : '#EF4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(needleAngle) * 42, gy + Math.sin(needleAngle) * 42);
    ctx.stroke();

    ctx.fillStyle = isNull ? '#10B981' : dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '700 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(
      isNull ? bi('NULL POINT REACHED (I_g ≈ 0)', 'নিস্পন্দ বিন্দু (I_g ≈ 0)') : `G Deflection: ${(result.galvanometerDeflection * 30).toFixed(1)} div`,
      gx,
      gy + 22
    );

    // 100cm / L wire scale at bottom
    const wireX = 36;
    const wireW = w - 72;
    const wireY = h - 72;
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(wireX, wireY);
    ctx.lineTo(wireX + wireW, wireY);
    ctx.stroke();

    // Jockey marker
    const maxLen = params.mode === 'meter-bridge' ? 100 : params.wireLengthCm;
    const frac = Math.min(1, Math.max(0, params.jockeyPosCm / maxLen));
    const jx = wireX + frac * wireW;
    ctx.fillStyle = '#0EA5E9';
    ctx.beginPath();
    ctx.moveTo(jx, wireY - 4);
    ctx.lineTo(jx - 8, wireY - 22);
    ctx.lineTo(jx + 8, wireY - 22);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
    ctx.font = '600 11px monospace';
    ctx.fillText(`Jockey l = ${params.jockeyPosCm.toFixed(1)} cm`, jx, wireY + 22);
    ctx.textAlign = 'left';
  }, [params, result, prefs.theme, bi]);

  const recordTrial = () => {
    // Include realistic least-count scatter around current jockey position
    const jitter = (Math.random() - 0.5) * params.leastCountCm * 2;
    const reading = Number((params.jockeyPosCm + jitter).toFixed(2));
    setParams((p) => ({
      ...p,
      repeatedReadingsCm: [...p.repeatedReadingsCm.slice(-7), reading],
    }));
  };

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams(DEFAULT_BRIDGE)}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-1.5">
            {(['meter-bridge', 'potentiometer'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() =>
                  setParams((p) => ({
                    ...p,
                    mode: m,
                    wireLengthCm: m === 'meter-bridge' ? 100 : 400,
                    jockeyPosCm: m === 'meter-bridge' ? 50 : 150,
                    repeatedReadingsCm: m === 'meter-bridge' ? [59.8, 60.0, 60.2] : [118, 120, 121],
                  }))
                }
                className={`min-h-[38px] rounded-lg border text-xs font-medium ${
                  params.mode === m
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m === 'meter-bridge' ? bi('Meter Bridge', 'মিটার ব্রিজ') : bi('Potentiometer', 'পোটেনশিওমিটার')}
              </button>
            ))}
          </div>

          <ParamSlider
            label={bi('Jockey Position l', 'জকির অবস্থান l')}
            value={params.jockeyPosCm}
            min={2}
            max={params.mode === 'meter-bridge' ? 98 : params.wireLengthCm - 5}
            step={0.5}
            unit="cm"
            onChange={(jockeyPosCm) => setParams((p) => ({ ...p, jockeyPosCm }))}
          />

          {params.mode === 'meter-bridge' ? (
            <>
              <ParamSlider label={bi('Known Resistance R', 'জানা রোধ R')} value={params.knownR} min={2} max={50} step={1} unit="Ω" onChange={(knownR) => setParams((p) => ({ ...p, knownR }))} />
              <ParamSlider label={bi('Target Unknown X', 'প্রকৃত অজানা রোধ X')} value={params.trueUnknownX} min={2} max={50} step={1} unit="Ω" onChange={(trueUnknownX) => setParams((p) => ({ ...p, trueUnknownX }))} />
            </>
          ) : (
            <>
              <ParamSlider label={bi('Standard Cell E₁', 'প্রমাণ কোষ E₁')} value={params.E1_V} min={0.8} max={2.5} step={0.1} unit="V" onChange={(E1_V) => setParams((p) => ({ ...p, E1_V }))} />
              <ParamSlider label={bi('Test Cell E₂', 'পরীক্ষাধীন কোষ E₂')} value={params.E2_V} min={0.5} max={3.0} step={0.1} unit="V" onChange={(E2_V) => setParams((p) => ({ ...p, E2_V }))} />
            </>
          )}

          <ParamSlider label={bi('Galvanometer Sensitivity', 'সংবেদনশীলতা')} value={params.sensitivity} min={1} max={5} step={0.5} unit="×" onChange={(sensitivity) => setParams((p) => ({ ...p, sensitivity }))} />

          <div className="flex gap-2">
            <button
              type="button"
              onClick={recordTrial}
              className="flex-1 min-h-[40px] rounded-lg bg-sky-600 px-3 text-xs font-semibold text-white hover:bg-sky-700"
            >
              {bi('Record Trial Reading', 'পাঠ সংরক্ষণ')}
            </button>
            <button
              type="button"
              onClick={() => setParams((p) => ({ ...p, repeatedReadingsCm: [] }))}
              className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {bi('Clear', 'মুছুন')}
            </button>
          </div>
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[290px] block"
          aria-label="Meter bridge and potentiometer galvanometer canvas"
        />
      }
      graphs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Galvanometer Deflection vs Jockey Position', 'জকির অবস্থানের সাথে গ্যালভানোমিটার বিচ্যুতি')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.deflectionCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="posCm" stroke={chart.axis} fontSize={11} unit="cm" />
                  <YAxis stroke={chart.axis} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="deflection" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Deflection" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Repeated Readings Scatter (cm)', 'পুনরাবৃত্ত পাঠের বিস্তার (cm)')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="trial" type="number" stroke={chart.axis} fontSize={11} name="Trial" />
                  <YAxis dataKey="cm" type="number" domain={['auto', 'auto']} stroke={chart.axis} fontSize={11} unit="cm" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Scatter
                    data={params.repeatedReadingsCm.map((cm, idx) => ({ trial: idx + 1, cm }))}
                    fill={chart.secondary}
                    name="Reading (cm)"
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Null Point l₀', 'প্রকৃত নিস্পন্দ বিন্দু l₀'), value: result.nullPointCm.toFixed(1), unit: 'cm', highlight: true },
        {
          label: params.mode === 'meter-bridge' ? bi('Measured X', 'নির্ণীত রোধ X') : bi('Measured E₂', 'নির্ণীত E₂'),
          value: result.measuredValue.toFixed(2),
          unit: params.mode === 'meter-bridge' ? 'Ω' : 'V',
          highlight: true,
        },
        { label: bi('% Error (Current)', 'শতকরা ত্রুটি'), value: result.percentError.toFixed(2), unit: '%' },
        { label: bi('Trial Mean', 'পাঠের গড়'), value: result.stats.mean.toFixed(2), unit: params.mode === 'meter-bridge' ? 'Ω' : 'V' },
        { label: bi('Std Deviation σ', 'পরিমিত বিচ্যুতি σ'), value: result.stats.stdDeviation.toFixed(3), unit: params.mode === 'meter-bridge' ? 'Ω' : 'V' },
      ]}
      substitutions={[
        params.mode === 'meter-bridge'
          ? {
              label: 'Meter Bridge: X = R · l / (100 − l)',
              expression: `${params.knownR} × ${params.jockeyPosCm.toFixed(1)} / (100 − ${params.jockeyPosCm.toFixed(1)})`,
              result: `${result.measuredValue.toFixed(2)} Ω`,
            }
          : {
              label: 'Potentiometer: E₂ = E₁ · l₂ / l₁',
              expression: `${params.E1_V} × ${params.jockeyPosCm.toFixed(1)} / ${(params.E1_V / Math.max(0.001, result.potentialGradientVcm)).toFixed(1)}`,
              result: `${result.measuredValue.toFixed(2)} V`,
            },
      ]}
    />
  );
};

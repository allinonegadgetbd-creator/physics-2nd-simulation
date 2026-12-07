import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Area,
  AreaChart,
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
  calculateOptics,
  calculateWaveOptics,
  type OpticalElement,
  type OpticsBenchMode,
  type OpticsParams,
  type WaveOpticsParams,
} from '../physics/optics';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

const DEFAULT_OPTICS: OpticsParams = {
  mode: 'lens-mirror',
  n1: 1.5,
  n2: 1.0,
  incidenceDeg: 35,
  element: 'convex-lens',
  focalLengthAbs_cm: 12,
  objectDistance_cm: 24,
  objectHeight_cm: 5,
  prismAngleDeg: 60,
  prismN: 1.5,
  lensR1_cm: 20,
  lensR2_cm: 20,
};

export const OpticsBenchSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-10');

  const [params, setParams] = useState<OpticsParams>(DEFAULT_OPTICS);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(() => calculateOptics(params), [params]);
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

    const cx = w / 2;
    const cy = h / 2;

    if (params.mode === 'refraction') {
      // Interface
      ctx.fillStyle = dark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(14, 165, 233, 0.14)';
      ctx.fillRect(0, cy, w, cy);
      ctx.strokeStyle = dark ? '#475569' : '#64748B';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(cx, 20);
      ctx.lineTo(cx, h - 20);
      ctx.stroke();
      ctx.setLineDash([]);

      // Incident ray
      const iRad = (params.incidenceDeg * Math.PI) / 180;
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - Math.sin(iRad) * 130, cy - Math.cos(iRad) * 130);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      if (result.isTIR) {
        // Total internal reflection ray back into medium 1
        ctx.strokeStyle = '#EF4444';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(iRad) * 130, cy - Math.cos(iRad) * 130);
        ctx.stroke();
        ctx.fillStyle = '#EF4444';
        ctx.font = '700 12px sans-serif';
        ctx.fillText(bi('TOTAL INTERNAL REFLECTION!', 'পূর্ণ অভ্যন্তরীণ প্রতিফলন!'), 18, 28);
      } else if (result.refractionDeg !== null) {
        const rRad = (result.refractionDeg * Math.PI) / 180;
        ctx.strokeStyle = '#10B981';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.sin(rRad) * 130, cy + Math.cos(rRad) * 130);
        ctx.stroke();
      }
    } else if (params.mode === 'lens-mirror') {
      // Optical axis
      ctx.strokeStyle = dark ? '#334155' : '#CBD5E1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();

      // Optical element at cx
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 84);
      ctx.lineTo(cx, cy + 84);
      ctx.stroke();

      const scale = Math.min(4.2, w / 140);
      const isMirror = params.element.includes('mirror');
      const objX = cx - params.objectDistance_cm * scale;
      const objH = params.objectHeight_cm * 8;
      const fPx = Math.abs(result.signedF_cm) * scale;

      // Focal markers
      [cx - fPx, cx + fPx].forEach((fx) => {
        ctx.beginPath();
        ctx.arc(fx, cy, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#F59E0B';
        ctx.fill();
      });

      // Object arrow
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(objX, cy);
      ctx.lineTo(objX, cy - objH);
      ctx.stroke();

      // Image arrow
      const vClamped = Math.max(-75, Math.min(75, result.imageDistance_cm));
      const imgX = isMirror ? cx - vClamped * scale : cx + vClamped * scale;
      const imgH = Math.max(-95, Math.min(95, result.magnification * objH));
      ctx.strokeStyle = result.isVirtual ? '#A855F7' : '#F59E0B';
      if (result.isVirtual) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(imgX, cy);
      ctx.lineTo(imgX, cy - imgH);
      ctx.stroke();
      ctx.setLineDash([]);

      // Principal rays
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.7)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(objX, cy - objH);
      ctx.lineTo(cx, cy - objH);
      ctx.lineTo(imgX, cy - imgH);
      ctx.moveTo(objX, cy - objH);
      ctx.lineTo(cx, cy);
      ctx.lineTo(imgX, cy - imgH);
      ctx.stroke();
    } else {
      // Prism triangle
      const size = 86;
      ctx.strokeStyle = '#38BDF8';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - size);
      ctx.lineTo(cx - size * 0.85, cy + size * 0.65);
      ctx.lineTo(cx + size * 0.85, cy + size * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ray path
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - 160, cy + 28);
      ctx.lineTo(cx - 38, cy - 8);
      ctx.lineTo(cx + 38, cy - 2);
      const exitY = cy + 20 + (result.prismDeviationDeg ?? 35) * 0.9;
      ctx.lineTo(cx + 160, exitY);
      ctx.stroke();
    }

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText('Sign convention: u > 0 real object; f > 0 converging; v > 0 real image', 14, h - 12);
  }, [params, result, prefs.theme, bi]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams(DEFAULT_OPTICS)}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1">
            {(
              [
                { id: 'refraction', label: bi('Snell/TIR', 'প্রতিসরণ') },
                { id: 'lens-mirror', label: bi('Lens/Mirror', 'লেন্স/দর্পণ') },
                { id: 'prism', label: bi('Prism', 'প্রিজম') },
              ] as Array<{ id: OpticsBenchMode; label: string }>
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setParams((p) => ({ ...p, mode: m.id }))}
                className={`min-h-[38px] rounded-lg border px-1 text-xs font-medium ${
                  params.mode === m.id
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {params.mode === 'refraction' && (
            <>
              <ParamSlider label="n₁ (Incident)" value={params.n1} min={1.0} max={2.4} step={0.05} unit="" onChange={(n1) => setParams((p) => ({ ...p, n1 }))} />
              <ParamSlider label="n₂ (Transmitted)" value={params.n2} min={1.0} max={2.4} step={0.05} unit="" onChange={(n2) => setParams((p) => ({ ...p, n2 }))} />
              <ParamSlider label={bi('Incidence Angle i', 'আপতন কোণ i')} value={params.incidenceDeg} min={0} max={85} step={1} unit="°" onChange={(incidenceDeg) => setParams((p) => ({ ...p, incidenceDeg }))} />
            </>
          )}

          {params.mode === 'lens-mirror' && (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'convex-lens', label: bi('Convex Lens', 'উত্তল লেন্স') },
                    { id: 'concave-lens', label: bi('Concave Lens', 'অবতল লেন্স') },
                    { id: 'concave-mirror', label: bi('Concave Mirror', 'অবতল দর্পণ') },
                    { id: 'convex-mirror', label: bi('Convex Mirror', 'উত্তল দর্পণ') },
                  ] as Array<{ id: OpticalElement; label: string }>
                ).map((el) => (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => setParams((p) => ({ ...p, element: el.id }))}
                    className={`min-h-[36px] rounded-lg border px-1.5 text-[11px] font-medium ${
                      params.element === el.id
                        ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {el.label}
                  </button>
                ))}
              </div>
              <ParamSlider label={bi('Focal Length |f|', 'ফোকাস দূরত্ব |f|')} value={params.focalLengthAbs_cm} min={5} max={35} step={1} unit="cm" onChange={(focalLengthAbs_cm) => setParams((p) => ({ ...p, focalLengthAbs_cm }))} />
              <ParamSlider label={bi('Object Distance u', 'বস্তুর দূরত্ব u')} value={params.objectDistance_cm} min={5} max={60} step={1} unit="cm" onChange={(objectDistance_cm) => setParams((p) => ({ ...p, objectDistance_cm }))} />
              <ParamSlider label={bi('Object Height hₒ', 'বস্তুর উচ্চতা hₒ')} value={params.objectHeight_cm} min={1} max={10} step={0.5} unit="cm" onChange={(objectHeight_cm) => setParams((p) => ({ ...p, objectHeight_cm }))} />
            </>
          )}

          {params.mode === 'prism' && (
            <>
              <ParamSlider label={bi('Prism Angle A', 'প্রিজম কোণ A')} value={params.prismAngleDeg} min={30} max={75} step={1} unit="°" onChange={(prismAngleDeg) => setParams((p) => ({ ...p, prismAngleDeg }))} />
              <ParamSlider label={bi('Prism Index n', 'প্রতিসরণাঙ্ক n')} value={params.prismN} min={1.3} max={1.9} step={0.02} unit="" onChange={(prismN) => setParams((p) => ({ ...p, prismN }))} />
              <ParamSlider label={bi('Incidence Angle i₁', 'আপতন কোণ i₁')} value={params.incidenceDeg} min={20} max={80} step={1} unit="°" onChange={(incidenceDeg) => setParams((p) => ({ ...p, incidenceDeg }))} />
            </>
          )}
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[300px] block"
          aria-label="Optical bench ray tracing simulation"
        />
      }
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {params.mode === 'prism'
              ? bi('Prism Deviation δ vs Incidence i₁', 'আপতন কোণ i₁ বনাম বিচ্যুতি δ')
              : bi('Image Distance v vs Object Distance u', 'বস্তুর দূরত্ব u বনাম বিম্ব দূরত্ব v')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.curveData}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="x" stroke={chart.axis} fontSize={11} unit={params.mode === 'prism' ? '°' : 'cm'} />
                <YAxis stroke={chart.axis} fontSize={11} unit={params.mode === 'prism' ? '°' : 'cm'} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="y" stroke={chart.primary} strokeWidth={2.5} dot={false} name={params.mode === 'prism' ? 'δ (°)' : 'v (cm)'} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Image Distance v', 'বিম্ব দূরত্ব v'), value: result.imageDistance_cm.toFixed(1), unit: 'cm', highlight: true },
        { label: bi('Magnification m', 'বিবর্ধন m'), value: result.magnification.toFixed(2), unit: '×' },
        { label: bi('Image Nature', 'বিম্বের প্রকৃতি'), value: result.isVirtual ? bi('Virtual', 'অবাস্তব') : bi('Real', 'বাস্তব') },
        { label: bi('Lens Power P', 'লেন্সের ক্ষমতা P'), value: result.powerDiopter.toFixed(2), unit: 'D', highlight: true },
        {
          label: bi('Critical Angle C', 'সংকট কোণ C'),
          value: result.criticalAngleDeg !== null ? result.criticalAngleDeg.toFixed(1) : 'N/A',
          unit: result.criticalAngleDeg !== null ? '°' : '',
        },
        {
          label: bi('Prism Deviation δ', 'প্রিজম বিচ্যুতি δ'),
          value: result.prismDeviationDeg !== null ? result.prismDeviationDeg.toFixed(1) : 'TIR',
          unit: result.prismDeviationDeg !== null ? '°' : '',
        },
      ]}
      substitutions={[
        {
          label: 'Thin Lens / Mirror: 1/f = 1/v + 1/u',
          expression: `1/${result.signedF_cm} − 1/${params.objectDistance_cm}`,
          result: `v = ${result.imageDistance_cm.toFixed(1)} cm`,
        },
        {
          label: 'Snell / Critical Angle',
          expression: `${params.n1} sin(${params.incidenceDeg}°) = ${params.n2} sin(r)`,
          result: result.isTIR ? 'Total Internal Reflection' : `r = ${result.refractionDeg?.toFixed(1)}°`,
        },
      ]}
    />
  );
};

const DEFAULT_WAVE: WaveOpticsParams = {
  mode: 'double-slit',
  frequency_Hz: 2.0,
  wavelength_m: 2.0,
  amplitude_m: 1.0,
  lightWavelength_nm: 580,
  slitSeparation_mm: 0.35,
  slitWidth_mm: 0.06,
  screenDist_m: 1.5,
  phaseDiffDeg: 0,
};

export const WaveOpticsSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-11');

  const [params, setParams] = useState<WaveOpticsParams>(DEFAULT_WAVE);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(0);

  const result = useMemo(() => calculateWaveOptics(params, simTime), [params, simTime]);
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

    if (params.mode === 'wave') {
      const cy = h / 2;
      ctx.strokeStyle = dark ? '#334155' : '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.stroke();

      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      result.waveSnapshot.forEach((pt, idx) => {
        const px = 20 + (pt.x / 10) * (w - 40);
        const py = cy - pt.ySum * 34;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    } else {
      // Double-slit barrier + animated wavefront circles + fringe screen
      const slitX = w * 0.28;
      const screenX = w - 58;
      const sepPx = 14 + params.slitSeparation_mm * 34;
      const s1Y = h / 2 - sepPx / 2;
      const s2Y = h / 2 + sepPx / 2;

      const hue = Math.round(((700 - params.lightWavelength_nm) / 300) * 260);
      const waveColor = `hsl(${Math.max(0, Math.min(265, hue))}, 90%, 55%)`;

      // Expanding wavefront rings
      const waveSpacing = 18 + (params.lightWavelength_nm - 400) * 0.04;
      const offset = (simTime * 42) % waveSpacing;
      ctx.lineWidth = 1.5;
      for (let r = offset; r < screenX - slitX; r += waveSpacing) {
        ctx.strokeStyle = waveColor;
        ctx.globalAlpha = Math.max(0.1, 0.7 - r / (screenX - slitX));
        ctx.beginPath();
        ctx.arc(slitX, s1Y, r, -Math.PI / 2.2, Math.PI / 2.2);
        ctx.stroke();
        if (params.mode === 'double-slit') {
          ctx.beginPath();
          ctx.arc(slitX, s2Y, r, -Math.PI / 2.2, Math.PI / 2.2);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // Barrier
      ctx.fillStyle = dark ? '#334155' : '#475569';
      ctx.fillRect(slitX - 4, 10, 8, h - 20);
      ctx.fillStyle = dark ? '#080F1E' : '#F8FAFC';
      ctx.fillRect(slitX - 5, s1Y - 4, 10, 8);
      if (params.mode === 'double-slit') ctx.fillRect(slitX - 5, s2Y - 4, 10, 8);

      // Screen bright/dark fringes
      result.intensityPattern.forEach((pt, idx) => {
        const y = ((pt.y_mm + 15) / 30) * (h - 24) + 12;
        const nextH = (h - 24) / result.intensityPattern.length + 1;
        ctx.fillStyle = waveColor;
        ctx.globalAlpha = pt.intensity;
        ctx.fillRect(screenX, y, 28, nextH);
        if (idx === 0) {
          ctx.globalAlpha = 1;
        }
      });
      ctx.globalAlpha = 1;
      ctx.strokeStyle = dark ? '#64748B' : '#334155';
      ctx.strokeRect(screenX, 12, 28, h - 24);
    }
  }, [params, result, simTime, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams(DEFAULT_WAVE);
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
                { id: 'wave', label: bi('Wave', 'তরঙ্গ') },
                { id: 'double-slit', label: bi('Double Slit', 'দ্বি-চির') },
                { id: 'single-slit', label: bi('Single Slit', 'একক চির') },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setParams((p) => ({ ...p, mode: m.id }))}
                className={`min-h-[38px] rounded-lg border px-1 text-xs font-medium ${
                  params.mode === m.id
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {params.mode === 'wave' ? (
            <>
              <ParamSlider label={bi('Frequency f', 'কম্পাঙ্ক f')} value={params.frequency_Hz} min={0.5} max={5} step={0.2} unit="Hz" onChange={(frequency_Hz) => setParams((p) => ({ ...p, frequency_Hz }))} />
              <ParamSlider label={bi('Wavelength λ', 'তরঙ্গদৈর্ঘ্য λ')} value={params.wavelength_m} min={0.5} max={4} step={0.2} unit="m" onChange={(wavelength_m) => setParams((p) => ({ ...p, wavelength_m }))} />
              <ParamSlider label={bi('Amplitude a', 'বিস্তার a')} value={params.amplitude_m} min={0.2} max={1.5} step={0.1} unit="m" onChange={(amplitude_m) => setParams((p) => ({ ...p, amplitude_m }))} />
              <ParamSlider label={bi('Phase Difference Δφ', 'দশা পার্থক্য')} value={params.phaseDiffDeg} min={0} max={360} step={15} unit="°" onChange={(phaseDiffDeg) => setParams((p) => ({ ...p, phaseDiffDeg }))} />
            </>
          ) : (
            <>
              <ParamSlider label={bi('Light Wavelength λ', 'আলোর তরঙ্গদৈর্ঘ্য λ')} value={params.lightWavelength_nm} min={400} max={700} step={10} unit="nm" onChange={(lightWavelength_nm) => setParams((p) => ({ ...p, lightWavelength_nm }))} />
              <ParamSlider label={bi('Slit Separation d', 'চিরের দূরত্ব d')} value={params.slitSeparation_mm} min={0.1} max={1.2} step={0.05} unit="mm" onChange={(slitSeparation_mm) => setParams((p) => ({ ...p, slitSeparation_mm }))} />
              <ParamSlider label={bi('Slit Width a', 'চিরের প্রস্থ a')} value={params.slitWidth_mm} min={0.02} max={0.3} step={0.01} unit="mm" onChange={(slitWidth_mm) => setParams((p) => ({ ...p, slitWidth_mm }))} />
              <ParamSlider label={bi('Screen Distance D', 'পর্দার দূরত্ব D')} value={params.screenDist_m} min={0.5} max={3.5} step={0.1} unit="m" onChange={(screenDist_m) => setParams((p) => ({ ...p, screenDist_m }))} />
            </>
          )}
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[290px] block"
          aria-label="Wave interference and double slit fringe canvas"
        />
      }
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {params.mode === 'wave'
              ? bi('Superposition Wave Displacement y(x)', 'উপরিপাতি তরঙ্গ সরণ y(x)')
              : bi('Screen Intensity Profile I(y)', 'পর্দার অবস্থানের সাথে আলোর তীব্রতা I(y)')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {params.mode === 'wave' ? (
                <LineChart data={result.waveSnapshot}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="x" stroke={chart.axis} fontSize={11} unit="m" />
                  <YAxis stroke={chart.axis} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="ySum" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Resultant y" />
                </LineChart>
              ) : (
                <AreaChart data={result.intensityPattern}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="y_mm" stroke={chart.axis} fontSize={11} unit="mm" />
                  <YAxis stroke={chart.axis} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Area type="monotone" dataKey="intensity" stroke={chart.primary} fill={chart.primary} fillOpacity={0.28} strokeWidth={2} name="Relative Intensity" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Wave Speed v = fλ', 'তরঙ্গ বেগ v'), value: result.waveSpeed_mps.toFixed(2), unit: 'm/s' },
        { label: bi('Fringe Width β = λD/d', 'ডোরার প্রস্থ β'), value: result.fringeWidth_mm.toFixed(2), unit: 'mm', highlight: true },
        { label: bi('1st Diffraction Min', 'প্রথম অপবর্তন ন্যূনতম'), value: result.firstDiffractionMin_mm.toFixed(2), unit: 'mm' },
        { label: bi('Path Difference Δx', 'পথ পার্থক্য Δx'), value: result.pathDiff_nm.toFixed(1), unit: 'nm' },
      ]}
      substitutions={[
        {
          label: "Young's Fringe Width: β = λD/d",
          expression: `(${params.lightWavelength_nm}nm × ${params.screenDist_m}m) / ${params.slitSeparation_mm}mm`,
          result: `${result.fringeWidth_mm.toFixed(2)} mm`,
        },
      ]}
    />
  );
};

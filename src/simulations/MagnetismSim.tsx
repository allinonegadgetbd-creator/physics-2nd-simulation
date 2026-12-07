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
  calculateFluxDipole,
  calculateMagneticFieldLab,
  type FluxDipoleParams,
  type MagneticFieldParams,
  type MagneticSourceType,
} from '../physics/magnetism';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

const DEFAULT_MAG: MagneticFieldParams = {
  sourceType: 'solenoid',
  current_A: 4,
  distance_cm: 5,
  turns_N: 150,
  solenoidLength_cm: 25,
  particleCharge_uC: 15,
  particleMass_mg: 1,
  particleSpeed_mps: 120,
  angleDeg: 90,
  wireLength_m: 0.5,
  hallThickness_mm: 1,
  carrierDensity_1e28: 8.5,
};

export const MagnetismFieldSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-06');

  const [params, setParams] = useState<MagneticFieldParams>(DEFAULT_MAG);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [simTime, setSimTime] = useState(0);

  const result = useMemo(() => calculateMagneticFieldLab(params), [params]);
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

    // Draw uniform B-field crosses (into page)
    ctx.strokeStyle = dark ? 'rgba(56,189,248,0.28)' : 'rgba(2,132,199,0.24)';
    ctx.lineWidth = 1.5;
    for (let gx = 40; gx < w; gx += 48) {
      for (let gy = 36; gy < h; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(gx - 4, gy - 4);
        ctx.lineTo(gx + 4, gy + 4);
        ctx.moveTo(gx + 4, gy - 4);
        ctx.lineTo(gx - 4, gy + 4);
        ctx.stroke();
      }
    }

    const cx = w / 2;
    const cy = h / 2;
    const sinT = Math.sin((params.angleDeg * Math.PI) / 180);

    if (sinT < 0.05) {
      // Straight undeflected path when v || B
      const px = ((simTime * params.particleSpeed_mps * 0.6) % (w - 40)) + 20;
      ctx.strokeStyle = '#38BDF8';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(20, cy);
      ctx.lineTo(w - 20, cy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(px, cy, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
    } else {
      // Cyclotron circular orbit
      const rPx = Math.min(Math.min(w, h) * 0.36, Math.max(22, result.cyclotronRadius_m * 14));
      ctx.strokeStyle = dark ? 'rgba(251,191,36,0.35)' : 'rgba(217,119,6,0.35)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, rPx, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      const omegaVis = Math.max(0.8, Math.min(8, result.angularVelocity_radS * 0.15));
      const sign = params.particleCharge_uC >= 0 ? 1 : -1;
      const ang = simTime * omegaVis * sign;
      const px = cx + Math.cos(ang) * rPx;
      const py = cy + Math.sin(ang) * rPx;

      // Velocity tangent arrow
      const vx = -Math.sin(ang) * sign * 28;
      const vy = Math.cos(ang) * sign * 28;
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + vx, py + vy);
      ctx.stroke();

      // Centripetal Lorentz force arrow toward center
      const fx = ((cx - px) / rPx) * 24;
      const fy = ((cy - py) / rPx) * 24;
      ctx.strokeStyle = '#EF4444';
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + fx, py + fy);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 8, 0, Math.PI * 2);
      ctx.fillStyle = params.particleCharge_uC >= 0 ? '#F59E0B' : '#38BDF8';
      ctx.fill();
    }

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(`B = ${result.B_mT.toFixed(2)} mT   |   Green: v⃗   |   Red: F⃗_Lorentz`, 14, 22);
  }, [params, result, simTime, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams(DEFAULT_MAG);
        setSimTime(0);
      }}
      onStepForward={() => setSimTime((t) => t + 0.1)}
      speed={speed}
      onChangeSpeed={setSpeed}
      simTime={simTime}
      onScrubTime={setSimTime}
      controls={
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-1.5">
            {(['wire', 'coil', 'solenoid'] as MagneticSourceType[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setParams((p) => ({ ...p, sourceType: s }))}
                className={`min-h-[38px] rounded-lg border text-xs font-medium capitalize ${
                  params.sourceType === s
                    ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <ParamSlider label={bi('Current I', 'তড়িৎ প্রবাহ I')} value={params.current_A} min={0.5} max={20} step={0.5} unit="A" onChange={(current_A) => setParams((p) => ({ ...p, current_A }))} />
          <ParamSlider label={params.sourceType === 'wire' ? bi('Distance r', 'দূরত্ব r') : bi('Radius R', 'ব্যাসার্ধ R')} value={params.distance_cm} min={1} max={20} step={0.5} unit="cm" onChange={(distance_cm) => setParams((p) => ({ ...p, distance_cm }))} />
          {params.sourceType !== 'wire' && (
            <ParamSlider label={bi('Coil Turns N', 'পাকসংখ্যা N')} value={params.turns_N} min={10} max={300} step={10} unit="" onChange={(turns_N) => setParams((p) => ({ ...p, turns_N }))} />
          )}
          <ParamSlider label={bi('Particle Charge q', 'আধান q')} value={params.particleCharge_uC} min={-40} max={40} step={2} unit="μC" onChange={(particleCharge_uC) => setParams((p) => ({ ...p, particleCharge_uC }))} />
          <ParamSlider label={bi('Particle Speed v', 'কণার বেগ v')} value={params.particleSpeed_mps} min={20} max={400} step={10} unit="m/s" onChange={(particleSpeed_mps) => setParams((p) => ({ ...p, particleSpeed_mps }))} />
          <ParamSlider label={bi('Angle θ (v to B)', 'কোণ θ (v ও B)')} value={params.angleDeg} min={0} max={180} step={5} unit="°" onChange={(angleDeg) => setParams((p) => ({ ...p, angleDeg }))} />
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[300px] block"
          aria-label="Magnetic field and Lorentz force trajectory simulation"
        />
      }
      graphs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('B-Field vs Distance r', 'দূরত্বের সাথে B-ক্ষেত্র')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.bVsDistanceCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="r_cm" stroke={chart.axis} fontSize={11} unit="cm" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="μT" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="B_uT" stroke={chart.primary} strokeWidth={2.5} dot={false} name="B (μT)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Lorentz Force F vs Angle θ', 'কোণ θ-এর সাথে লরেঞ্জ বল')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.forceVsAngleCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="angle" stroke={chart.axis} fontSize={11} unit="°" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="μN" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="F_uN" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="F (μN)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Magnetic Field B', 'চৌম্বক ক্ষেত্র B'), value: result.B_mT.toFixed(3), unit: 'mT', highlight: true },
        { label: bi('Lorentz Force F', 'লরেঞ্জ বল F'), value: result.lorentzForce_uN.toFixed(2), unit: 'μN', highlight: true },
        { label: bi('Wire Force BIL sinθ', 'তারের ওপর বল'), value: result.wireForce_mN.toFixed(2), unit: 'mN' },
        { label: bi('Orbit Radius r', 'বক্রপথের ব্যাসার্ধ r'), value: result.cyclotronRadius_m.toFixed(2), unit: 'm' },
        { label: bi('Coil Torque τ', 'কুণ্ডলীর টর্ক τ'), value: result.coilTorque_mNm.toFixed(3), unit: 'mN·m' },
        { label: bi('Hall Voltage V_H', 'হল ভোল্টেজ V_H'), value: result.hallVoltage_uV.toFixed(4), unit: 'μV' },
      ]}
      substitutions={[
        {
          label: 'Lorentz Force: F = qvB sinθ',
          expression: `${Math.abs(params.particleCharge_uC)}μC × ${params.particleSpeed_mps} × ${result.B_mT.toFixed(3)}mT × sin(${params.angleDeg}°)`,
          result: `${result.lorentzForce_uN.toFixed(2)} μN`,
        },
      ]}
    />
  );
};

const DEFAULT_FLUX: FluxDipoleParams = {
  H_Am: 800,
  mu_r: 5,
  area_cm2: 120,
  thetaDeg: 35,
  dipoleMoment_Am2: 1.5,
};

export const MagneticFluxSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-07');

  const [params, setParams] = useState<FluxDipoleParams>(DEFAULT_FLUX);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(() => calculateFluxDipole(params), [params]);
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

    // Horizontal magnetic field lines
    ctx.strokeStyle = dark ? 'rgba(56,189,248,0.45)' : 'rgba(2,132,199,0.45)';
    ctx.lineWidth = 2;
    for (let y = 36; y < h - 24; y += 34) {
      ctx.beginPath();
      ctx.moveTo(28, y);
      ctx.lineTo(w - 28, y);
      ctx.lineTo(w - 36, y - 5);
      ctx.moveTo(w - 28, y);
      ctx.lineTo(w - 36, y + 5);
      ctx.stroke();
    }

    // Tilted surface loop
    const cx = w / 2;
    const cy = h / 2;
    const rad = (params.thetaDeg * Math.PI) / 180;
    const halfLen = 68;
    const nx = Math.cos(rad);
    const ny = Math.sin(rad);
    // Plane lies perpendicular to normal (nx, ny)
    const px = -ny * halfLen;
    const py = nx * halfLen;

    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - px, cy - py);
    ctx.lineTo(cx + px, cy + py);
    ctx.stroke();

    // Normal vector
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + nx * 62, cy - ny * 62);
    ctx.stroke();

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillText(`Φ = ${result.flux_mWb.toFixed(3)} mWb   |   θ = ${params.thetaDeg}° (from normal)`, 18, 24);
  }, [params, result, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams(DEFAULT_FLUX)}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Field Intensity H', 'ক্ষেত্র তীব্রতা H')} value={params.H_Am} min={100} max={4000} step={100} unit="A/m" onChange={(H_Am) => setParams((p) => ({ ...p, H_Am }))} />
          <ParamSlider label={bi('Relative Permeability μᵣ', 'আপেক্ষিক ভেদ্যতা μᵣ')} value={params.mu_r} min={1} max={50} step={1} unit="" onChange={(mu_r) => setParams((p) => ({ ...p, mu_r }))} />
          <ParamSlider label={bi('Surface Area A', 'পৃষ্ঠের ক্ষেত্রফল A')} value={params.area_cm2} min={20} max={400} step={10} unit="cm²" onChange={(area_cm2) => setParams((p) => ({ ...p, area_cm2 }))} />
          <ParamSlider label={bi('Normal Angle θ', 'অভিলম্ব কোণ θ')} value={params.thetaDeg} min={0} max={180} step={5} unit="°" onChange={(thetaDeg) => setParams((p) => ({ ...p, thetaDeg }))} />
          <ParamSlider label={bi('Dipole Moment m', 'চৌম্বক ভ্রামক m')} value={params.dipoleMoment_Am2} min={0.2} max={5} step={0.2} unit="A·m²" onChange={(dipoleMoment_Am2) => setParams((p) => ({ ...p, dipoleMoment_Am2 }))} />
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[290px] block"
          aria-label="Magnetic flux and dipole orientation canvas"
        />
      }
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Magnetic Flux Φ (cosθ) vs Dipole Torque τ (sinθ)', 'কোণ θ-এর সাথে ফ্লাক্স Φ ও টর্ক τ')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.fluxVsTheta}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="theta" stroke={chart.axis} fontSize={11} unit="°" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="flux_mWb" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Φ (mWb)" />
                <Line type="monotone" dataKey="torque_mNm" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="τ (mN·m)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Flux Density B = μ₀μᵣH', 'চৌম্বক ক্ষেত্র B'), value: result.B_mT.toFixed(2), unit: 'mT', highlight: true },
        { label: bi('Magnetic Flux Φ', 'চৌম্বক ফ্লাক্স Φ'), value: result.flux_mWb.toFixed(3), unit: 'mWb', highlight: true },
        { label: bi('Dipole Torque τ', 'দ্বিধ্রুব টর্ক τ'), value: result.torque_mNm.toFixed(2), unit: 'mN·m' },
        { label: bi('Potential Energy U', 'বিভব শক্তি U'), value: result.potentialEnergy_mJ.toFixed(2), unit: 'mJ' },
      ]}
      substitutions={[
        {
          label: 'Magnetic Flux: Φ = BA cosθ',
          expression: `${result.B_mT.toFixed(2)}mT × ${params.area_cm2}cm² × cos(${params.thetaDeg}°)`,
          result: `${result.flux_mWb.toFixed(3)} mWb`,
        },
      ]}
    />
  );
};

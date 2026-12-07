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
  calculateCapacitor,
  evaluateElectricField,
  generateFieldRadialProfile,
  type CapacitorParams,
  type PointCharge,
} from '../physics/electrostatics';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

export const ElectrostaticsFieldSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-02');

  const [q1, setQ1] = useState(4);
  const [q2, setQ2] = useState(-4);
  const [testQ, setTestQ] = useState(1);
  const [probe, setProbe] = useState({ x: 0, y: 0.65 });
  const [showContours, setShowContours] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const charges: PointCharge[] = useMemo(
    () => [
      { id: 'q1', qMicroC: q1, x: -0.9, y: 0 },
      { id: 'q2', qMicroC: q2, x: 0.9, y: 0 },
    ],
    [q1, q2]
  );

  const field = useMemo(
    () => evaluateElectricField(charges, probe.x, probe.y, testQ),
    [charges, probe.x, probe.y, testQ]
  );

  const radialProfile = useMemo(() => generateFieldRadialProfile(q1), [q1]);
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

    const toPx = (mx: number, my: number) => ({
      x: w / 2 + (mx / 2.4) * (w / 2),
      y: h / 2 - (my / 1.4) * (h / 2),
    });

    // Equipotential heat map dots (coarse grid for smooth 60fps mobile)
    if (showContours) {
      const step = 14;
      for (let px = 0; px < w; px += step) {
        for (let py = 0; py < h; py += step) {
          const mx = ((px - w / 2) / (w / 2)) * 2.4;
          const my = -((py - h / 2) / (h / 2)) * 1.4;
          const ev = evaluateElectricField(charges, mx, my, testQ);
          const vNorm = Math.tanh(ev.V / 45000);
          if (Math.abs(vNorm) > 0.04) {
            ctx.fillStyle =
              vNorm > 0
                ? `rgba(239, 68, 68, ${Math.abs(vNorm) * 0.28})`
                : `rgba(14, 165, 233, ${Math.abs(vNorm) * 0.28})`;
            ctx.fillRect(px, py, step, step);
          }
        }
      }
    }

    // Vector field grid arrows
    const cols = 13;
    const rows = 8;
    for (let ix = 0; ix < cols; ix++) {
      for (let iy = 0; iy < rows; iy++) {
        const mx = -2.0 + (ix / (cols - 1)) * 4.0;
        const my = -1.1 + (iy / (rows - 1)) * 2.2;
        const ev = evaluateElectricField(charges, mx, my, 1);
        if (ev.Emag < 10) continue;
        const p = toPx(mx, my);
        const angle = Math.atan2(-ev.Ey, ev.Ex);
        const len = Math.min(18, 6 + Math.log10(ev.Emag) * 2.2);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.65)' : 'rgba(51,65,85,0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-len / 2, 0);
        ctx.lineTo(len / 2, 0);
        ctx.lineTo(len / 2 - 4, -3);
        ctx.moveTo(len / 2, 0);
        ctx.lineTo(len / 2 - 4, 3);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Draw Charges
    charges.forEach((ch, idx) => {
      const pos = toPx(ch.x, ch.y);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
      ctx.fillStyle = ch.qMicroC >= 0 ? '#DC2626' : '#0284C7';
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`q${idx + 1}: ${ch.qMicroC > 0 ? '+' : ''}${ch.qMicroC}`, pos.x, pos.y + 4);
    });

    // Draw Test Charge Probe & Force Vector
    const tp = toPx(probe.x, probe.y);
    ctx.beginPath();
    ctx.arc(tp.x, tp.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (field.Fmag > 1e-6) {
      const fAngle = Math.atan2(-field.Fy, field.Fx);
      const fLen = Math.min(60, 14 + field.Fmag * 120);
      ctx.save();
      ctx.translate(tp.x, tp.y);
      ctx.rotate(fAngle);
      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(fLen, 0);
      ctx.lineTo(fLen - 7, -5);
      ctx.moveTo(fLen, 0);
      ctx.lineTo(fLen - 7, 5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.textAlign = 'left';
  }, [charges, probe, showContours, testQ, field, prefs.theme]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 2.4;
    const my = -((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * 1.4;
    setProbe({
      x: Number(Math.max(-2.1, Math.min(2.1, mx)).toFixed(2)),
      y: Number(Math.max(-1.2, Math.min(1.2, my)).toFixed(2)),
    });
  };

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setQ1(4);
        setQ2(-4);
        setTestQ(1);
        setProbe({ x: 0, y: 0.65 });
      }}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label="Charge q₁" value={q1} min={-10} max={10} step={1} unit="μC" onChange={setQ1} />
          <ParamSlider label="Charge q₂" value={q2} min={-10} max={10} step={1} unit="μC" onChange={setQ2} />
          <ParamSlider label={bi('Test Charge q₀', 'পরীক্ষণ আধান q₀')} value={testQ} min={-5} max={5} step={0.5} unit="μC" onChange={setTestQ} />
          <ParamSlider label={bi('Probe X', 'অবস্থান X')} value={probe.x} min={-2} max={2} step={0.05} unit="m" onChange={(x) => setProbe((p) => ({ ...p, x }))} />
          <ParamSlider label={bi('Probe Y', 'অবস্থান Y')} value={probe.y} min={-1.2} max={1.2} step={0.05} unit="m" onChange={(y) => setProbe((p) => ({ ...p, y }))} />
          <button
            type="button"
            onClick={() => setShowContours((s) => !s)}
            className="w-full min-h-[40px] rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {showContours ? bi('Hide Potential Map', 'বিভব মানচিত্র লুকান') : bi('Show Potential Map', 'বিভব মানচিত্র দেখান')}
          </button>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {bi('Tip: Tap or click anywhere on the field canvas to relocate the yellow test charge.', 'টিপস: ক্যানভাসের যেকোনো স্থানে ক্লিক করে পরীক্ষণ আধান সরাও।')}
          </p>
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className="h-[270px] w-full cursor-crosshair sm:h-[310px] block"
          aria-label="Electric field and equipotential map canvas"
        />
      }
      graphs={
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-900 dark:text-white">
              {bi('Radial Decay: E (1/r²) vs V (1/r) from q₁', 'দূরত্বের সাথে E (1/r²) ও V (1/r) পরিবর্তন')}
            </span>
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={radialProfile}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="r" stroke={chart.axis} fontSize={11} unit=" m" />
                <YAxis stroke={chart.axis} fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="E" stroke={chart.primary} strokeWidth={2.5} dot={false} name="|E| (kN/C)" />
                <Line type="monotone" dataKey="V" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="V (kV)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: '|E|', value: (field.Emag / 1000).toFixed(2), unit: 'kN/C', highlight: true },
        { label: 'Ex / Ey', value: `${(field.Ex / 1000).toFixed(1)} / ${(field.Ey / 1000).toFixed(1)}`, unit: 'kN/C' },
        { label: bi('Potential V', 'তড়িৎ বিভব V'), value: (field.V / 1000).toFixed(2), unit: 'kV', highlight: true },
        { label: bi('Force |F|', 'বল |F|'), value: (field.Fmag * 1000).toFixed(2), unit: 'mN' },
        { label: bi('Potential Energy U', 'বিভব শক্তি U'), value: (field.U * 1000).toFixed(2), unit: 'mJ' },
      ]}
      substitutions={[
        {
          label: 'Superposition V = Σ kqᵢ/rᵢ',
          expression: `V(q₁) + V(q₂) at (${probe.x}, ${probe.y})`,
          result: `${(field.V / 1000).toFixed(2)} kV`,
        },
        {
          label: 'Test Charge Energy U = q₀V',
          expression: `(${testQ} μC) × (${(field.V / 1000).toFixed(2)} kV)`,
          result: `${(field.U * 1000).toFixed(2)} mJ`,
        },
      ]}
    />
  );
};

const DEFAULT_CAP: CapacitorParams = {
  areaCm2: 150,
  distanceMm: 4,
  dielectricK: 2.0,
  voltageV: 12,
  batteryConnected: true,
  networkMode: 'series',
  c1_uF: 4,
  c2_uF: 4,
  c3_uF: 2,
};

export const CapacitanceSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-03');

  const [params, setParams] = useState<CapacitorParams>(DEFAULT_CAP);
  const [lockedQ_nC, setLockedQ_nC] = useState<number | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(
    () => calculateCapacitor({ ...params, initialQ_nC: lockedQ_nC }),
    [params, lockedQ_nC]
  );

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
    const plateW = Math.min(240, 80 + params.areaCm2 * 0.45);
    const gapPx = 28 + params.distanceMm * 4.5;
    const topY = h / 2 - gapPx / 2 - 14;
    const botY = h / 2 + gapPx / 2;

    // Dielectric fill
    if (params.dielectricK > 1.05) {
      ctx.fillStyle = dark ? 'rgba(245, 158, 11, 0.18)' : 'rgba(245, 158, 11, 0.22)';
      ctx.fillRect(cx - plateW / 2 + 8, topY + 14, plateW - 16, gapPx);
    }

    // Electric field arrows between plates
    const lineCount = Math.max(4, Math.min(11, Math.round(result.charge_nC * 1.4) + 3));
    ctx.strokeStyle = dark ? '#38BDF8' : '#0284C7';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < lineCount; i++) {
      const lx = cx - plateW / 2 + 16 + (i / Math.max(1, lineCount - 1)) * (plateW - 32);
      ctx.beginPath();
      ctx.moveTo(lx, topY + 16);
      ctx.lineTo(lx, botY - 2);
      ctx.lineTo(lx - 4, botY - 8);
      ctx.moveTo(lx, botY - 2);
      ctx.lineTo(lx + 4, botY - 8);
      ctx.stroke();
    }

    // Plates
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(cx - plateW / 2, topY, plateW, 14);
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(cx - plateW / 2, botY, plateW, 14);

    // Charge signs
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('+ + + + + +', cx, topY + 11);
    ctx.fillText('− − − − − −', cx, botY + 11);

    // Status label
    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(
      params.batteryConnected
        ? `Battery ON (V = ${result.voltage_V.toFixed(1)} V fixed)`
        : `Isolated (Q = ${result.charge_nC.toFixed(2)} nC fixed)`,
      16,
      24
    );
  }, [params, result, prefs.theme]);

  const toggleBattery = () => {
    if (params.batteryConnected) {
      setLockedQ_nC(result.charge_nC);
      setParams((p) => ({ ...p, batteryConnected: false }));
    } else {
      setLockedQ_nC(undefined);
      setParams((p) => ({ ...p, batteryConnected: true }));
    }
  };

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => {
        setParams(DEFAULT_CAP);
        setLockedQ_nC(undefined);
      }}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <button
            type="button"
            onClick={toggleBattery}
            className={`w-full min-h-[42px] rounded-lg px-3 text-xs font-semibold transition-colors ${
              params.batteryConnected
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
            }`}
          >
            {params.batteryConnected
              ? bi('Battery Connected (V fixed) — Click to Disconnect', 'ব্যাটারি যুক্ত (V স্থির) — বিচ্ছিন্ন করুন')
              : bi('Battery Isolated (Q fixed) — Click to Connect', 'ব্যাটারি বিচ্ছিন্ন (Q স্থির) — যুক্ত করুন')}
          </button>

          <ParamSlider label={bi('Plate Area A', 'পাতের ক্ষেত্রফল A')} value={params.areaCm2} min={30} max={400} step={10} unit="cm²" onChange={(areaCm2) => setParams((p) => ({ ...p, areaCm2 }))} />
          <ParamSlider label={bi('Separation d', 'পাতের দূরত্ব d')} value={params.distanceMm} min={1} max={20} step={0.5} unit="mm" onChange={(distanceMm) => setParams((p) => ({ ...p, distanceMm }))} />
          <ParamSlider label={bi('Dielectric κ', 'ডাই-ইলেকট্রিক ধ্রুবক κ')} value={params.dielectricK} min={1} max={10} step={0.5} unit="" onChange={(dielectricK) => setParams((p) => ({ ...p, dielectricK }))} />
          <ParamSlider label={bi('Source Voltage V', 'ব্যাটারির বিভব V')} value={params.voltageV} min={1} max={24} step={1} unit="V" disabled={!params.batteryConnected} onChange={(voltageV) => setParams((p) => ({ ...p, voltageV }))} />

          <div className="border-t border-slate-200 pt-3 dark:border-slate-800 space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {(['series', 'parallel'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setParams((p) => ({ ...p, networkMode: m }))}
                  className={`min-h-[38px] rounded-lg border text-xs font-medium ${
                    params.networkMode === m
                      ? 'border-sky-500 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                      : 'border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {m === 'series' ? bi('Series Network', 'শ্রেণি সমবায়') : bi('Parallel Network', 'সমান্তরাল সমবায়')}
                </button>
              ))}
            </div>
            <ParamSlider label="C₁" value={params.c1_uF} min={1} max={20} step={0.5} unit="μF" onChange={(c1_uF) => setParams((p) => ({ ...p, c1_uF }))} />
            <ParamSlider label="C₂" value={params.c2_uF} min={1} max={20} step={0.5} unit="μF" onChange={(c2_uF) => setParams((p) => ({ ...p, c2_uF }))} />
            <ParamSlider label="C₃" value={params.c3_uF} min={1} max={20} step={0.5} unit="μF" onChange={(c3_uF) => setParams((p) => ({ ...p, c3_uF }))} />
          </div>
        </div>
      }
      stage={
        <canvas
          ref={canvasRef}
          className="h-[260px] w-full sm:h-[290px] block"
          aria-label="Parallel plate capacitor simulation canvas"
        />
      }
      graphs={
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Capacitance C vs Plate Distance d', 'দূরত্ব d-এর সাথে ধারকত্ব C')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={result.cVsDistanceCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="d_mm" stroke={chart.axis} fontSize={11} unit="mm" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="pF" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="C_pF" stroke={chart.primary} strokeWidth={2.5} dot={false} name="C (pF)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Network Energy & Charge Distribution', 'সমবায়ে সঞ্চিত শক্তি (mJ)')}
            </div>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={result.branchData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="name" stroke={chart.axis} fontSize={11} />
                  <YAxis stroke={chart.axis} fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Bar dataKey="U_mJ" fill={chart.secondary} name="Energy (mJ)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Plate Capacitance C', 'ধারকত্ব C'), value: result.capacitance_pF.toFixed(1), unit: 'pF', highlight: true },
        { label: bi('Stored Charge Q', 'সঞ্চিত আধান Q'), value: result.charge_nC.toFixed(2), unit: 'nC' },
        { label: bi('Plate Voltage V', 'পাতের বিভব V'), value: result.voltage_V.toFixed(2), unit: 'V' },
        { label: bi('Stored Energy U', 'সঞ্চিত শক্তি U'), value: result.energy_nJ.toFixed(1), unit: 'nJ', highlight: true },
        { label: bi('Network C_eq', 'সমবায়ের তুল্য C_eq'), value: result.Ceq_uF.toFixed(2), unit: 'μF', highlight: true },
      ]}
      substitutions={[
        {
          label: 'Parallel Plate: C = κε₀A/d',
          expression: `${params.dielectricK} × 8.854p × (${params.areaCm2}cm² / ${params.distanceMm}mm)`,
          result: `${result.capacitance_pF.toFixed(1)} pF`,
        },
        {
          label: `${params.networkMode === 'series' ? 'Series' : 'Parallel'} C_eq`,
          expression: `C₁=${params.c1_uF}, C₂=${params.c2_uF}, C₃=${params.c3_uF} μF`,
          result: `${result.Ceq_uF.toFixed(2)} μF`,
        },
      ]}
    />
  );
};

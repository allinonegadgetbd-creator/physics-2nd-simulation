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
  calculateAstrophysics,
  calculateSemiconductor,
  type AstrophysicsParams,
  type SemiconductorParams,
} from '../physics/semiconductorAstro';
import { PHYS } from '../physics/constants';
import { ParamSlider } from '../components/sim/ParamSlider';
import { SimulationShell } from '../components/sim/SimulationShell';
import { useChartColors } from '../components/sim/ChartTheme';

export const SemiconductorSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-16');

  const [params, setParams] = useState<SemiconductorParams>({
    diodeVoltage_V: 0.65,
    idealityN: 1.5,
    tempK: 300,
    supplyVCC_V: 12,
    loadRL_kOhm: 2.0,
    baseCurrent_uA: 30,
    beta: 100,
    inputSignal_mV: 20,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [graphKind, setGraphKind] = useState<'amp' | 'diode'>('amp');

  const result = useMemo(() => calculateSemiconductor(params), [params]);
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

    // Draw NPN Common-Emitter visual & Q-point bar
    const cx = w * 0.34;
    const cy = h / 2;

    // Transistor circle
    ctx.strokeStyle = result.region === 'Active' ? '#10B981' : result.region === 'Saturation' ? '#F59E0B' : '#EF4444';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 38, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '700 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NPN BJT', cx, cy + 4);
    ctx.fillText(`I_B=${params.baseCurrent_uA}μA`, cx - 76, cy + 4);
    ctx.fillText(`I_C=${result.IC_mA.toFixed(2)}mA`, cx + 76, cy - 26);
    ctx.fillText(`I_E=${result.IE_mA.toFixed(2)}mA`, cx + 76, cy + 34);

    // Operating region gauge on right
    const gx = w * 0.68;
    const gw = w * 0.24;
    ctx.textAlign = 'left';
    ctx.fillText(`Region: ${result.region}`, gx, 52);
    ctx.fillStyle = dark ? '#1E293B' : '#E2E8F0';
    ctx.fillRect(gx, 66, gw, 16);
    const qFrac = Math.min(1, Math.max(0, result.VCE_V / params.supplyVCC_V));
    ctx.fillStyle = result.region === 'Active' ? '#10B981' : '#F59E0B';
    ctx.fillRect(gx, 66, qFrac * gw, 16);
    ctx.fillStyle = dark ? '#CBD5E1' : '#475569';
    ctx.fillText(`V_CE = ${result.VCE_V.toFixed(2)} V`, gx, 104);
    if (result.isClipping) {
      ctx.fillStyle = '#EF4444';
      ctx.fillText('CLIPPING DETECTED!', gx, 130);
    }
  }, [params, result, prefs.theme]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams({ diodeVoltage_V: 0.65, idealityN: 1.5, tempK: 300, supplyVCC_V: 12, loadRL_kOhm: 2, baseCurrent_uA: 30, beta: 100, inputSignal_mV: 20 })}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Base Current I_B', 'বেস প্রবাহ I_B')} value={params.baseCurrent_uA} min={0} max={120} step={2} unit="μA" onChange={(baseCurrent_uA) => setParams((p) => ({ ...p, baseCurrent_uA }))} />
          <ParamSlider label={bi('Current Gain β', 'কারেন্ট গেইন β')} value={params.beta} min={20} max={250} step={10} unit="" onChange={(beta) => setParams((p) => ({ ...p, beta }))} />
          <ParamSlider label={bi('Supply Voltage V_CC', 'সাপ্লাই ভোল্টেজ V_CC')} value={params.supplyVCC_V} min={5} max={24} step={1} unit="V" onChange={(supplyVCC_V) => setParams((p) => ({ ...p, supplyVCC_V }))} />
          <ParamSlider label={bi('Load Resistor R_L', 'লোড রোধ R_L')} value={params.loadRL_kOhm} min={0.5} max={8} step={0.5} unit="kΩ" onChange={(loadRL_kOhm) => setParams((p) => ({ ...p, loadRL_kOhm }))} />
          <ParamSlider label={bi('Input Signal v_in', 'ইনপুট সিগনাল')} value={params.inputSignal_mV} min={5} max={100} step={5} unit="mV" onChange={(inputSignal_mV) => setParams((p) => ({ ...p, inputSignal_mV }))} />
          <ParamSlider label={bi('Diode Bias V_d', 'ডায়োড ভোল্টেজ V_d')} value={params.diodeVoltage_V} min={-1} max={0.85} step={0.05} unit="V" onChange={(diodeVoltage_V) => setParams((p) => ({ ...p, diodeVoltage_V }))} />
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[240px] w-full sm:h-[260px] block" aria-label="BJT amplifier and diode operating point" />}
      graphs={
        <div className="space-y-2">
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-900">
            <button type="button" onClick={() => setGraphKind('amp')} className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${graphKind === 'amp' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'}`}>
              Amplifier V_out(t)
            </button>
            <button type="button" onClick={() => setGraphKind('diode')} className={`min-h-[32px] rounded-md px-3 text-xs font-medium ${graphKind === 'diode' ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300' : 'text-slate-600 dark:text-slate-400'}`}>
              Diode I-V Curve
            </button>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {graphKind === 'amp' ? (
                <LineChart data={result.waveformData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="deg" stroke={chart.axis} fontSize={11} unit="°" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="V" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="vOut_V" stroke={chart.primary} strokeWidth={2.5} dot={false} name="V_out (V)" />
                </LineChart>
              ) : (
                <LineChart data={result.diodeIVCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                  <XAxis dataKey="V" stroke={chart.axis} fontSize={11} unit="V" />
                  <YAxis stroke={chart.axis} fontSize={11} unit="mA" />
                  <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                  <Line type="monotone" dataKey="I_mA" stroke={chart.secondary} strokeWidth={2.5} dot={false} name="I_diode (mA)" />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: bi('Operating Region', 'অঞ্চল'), value: result.region, highlight: true },
        { label: 'I_C / I_E', value: `${result.IC_mA.toFixed(2)} / ${result.IE_mA.toFixed(2)}`, unit: 'mA' },
        { label: 'α = β/(1+β)', value: result.alpha.toFixed(3), unit: '' },
        { label: bi('Voltage Gain |Aᵥ|', 'ভোল্টেজ গেইন'), value: result.voltageGain.toFixed(1), unit: '×', highlight: true },
        { label: 'Diode I_d', value: result.diodeCurrent_mA.toFixed(2), unit: 'mA' },
        { label: 'Dynamic r_d', value: result.dynamicResistance_Ohm > 9999 ? '>10k' : result.dynamicResistance_Ohm.toFixed(1), unit: 'Ω' },
      ]}
      substitutions={[
        {
          label: 'Charge Conservation: I_E = I_B + I_C',
          expression: `${(params.baseCurrent_uA / 1000).toFixed(3)} mA + ${result.IC_mA.toFixed(2)} mA`,
          result: `${result.IE_mA.toFixed(2)} mA`,
        },
      ]}
    />
  );
};

export const AstrophysicsSim: React.FC = () => {
  const { bi, prefs } = useApp();
  const chart = useChartColors();
  const meta = getSimulationById('sim-17');

  const [params, setParams] = useState<AstrophysicsParams>({
    solarMasses: 5,
    objectRadius_km: 25,
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  const result = useMemo(() => calculateAstrophysics(params), [params]);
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
    const maxRef = Math.max(result.schwarzschildRadius_km, params.objectRadius_km, 1);
    const maxPx = Math.min(w, h) * 0.38;
    const rsPx = Math.max(12, (result.schwarzschildRadius_km / maxRef) * maxPx);
    const objPx = Math.max(8, (params.objectRadius_km / maxRef) * maxPx);

    // Object sphere
    ctx.beginPath();
    ctx.arc(cx, cy, objPx, 0, Math.PI * 2);
    ctx.fillStyle = result.isBlackHole ? '#020617' : '#F59E0B';
    ctx.fill();
    ctx.strokeStyle = result.isBlackHole ? '#F97316' : '#FBBF24';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Event Horizon dashed ring
    ctx.beginPath();
    ctx.setLineDash([6, 4]);
    ctx.arc(cx, cy, rsPx, 0, Math.PI * 2);
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = dark ? '#E2E8F0' : '#0F172A';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillText(
      result.isBlackHole
        ? bi(`BLACK HOLE FORMED (R ≤ Rₛ = ${result.schwarzschildRadius_km.toFixed(2)} km)`, `ব্ল্যাক হোল গঠিত হয়েছে (R ≤ Rₛ)`)
        : bi(`Normal Compact Star (R = ${params.objectRadius_km} km > Rₛ = ${result.schwarzschildRadius_km.toFixed(2)} km)`, `সাধারণ নক্ষত্র (R > Rₛ)`),
      16,
      24
    );
  }, [params, result, prefs.theme, bi]);

  return (
    <SimulationShell
      meta={meta}
      isPlaying={isPlaying}
      onTogglePlay={() => setIsPlaying((p) => !p)}
      onReset={() => setParams({ solarMasses: 5, objectRadius_km: 25 })}
      speed={speed}
      onChangeSpeed={setSpeed}
      controls={
        <div className="space-y-4">
          <ParamSlider label={bi('Mass M (Solar Masses)', 'ভর M (সূর্য-ভর)')} value={params.solarMasses} min={0.5} max={50} step={0.5} unit="M☉" onChange={(solarMasses) => setParams((p) => ({ ...p, solarMasses }))} />
          <ParamSlider label={bi('Object Radius R', 'বস্তুর ব্যাসার্ধ R')} value={params.objectRadius_km} min={1} max={180} step={1} unit="km" onChange={(objectRadius_km) => setParams((p) => ({ ...p, objectRadius_km }))} />
          <div className="rounded-xl border border-slate-200 p-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
            1 M☉ = {(PHYS.solarMass / 1e30).toFixed(3)} × 10³⁰ kg ⇒ Rₛ ≈ 2.95 km
          </div>
        </div>
      }
      stage={<canvas ref={canvasRef} className="h-[260px] w-full sm:h-[290px] block" aria-label="Schwarzschild radius black hole comparison canvas" />}
      graphs={
        <div className="space-y-1">
          <div className="text-xs font-semibold text-slate-900 dark:text-white">
            {bi('Schwarzschild Radius Rₛ vs Mass M (Linear Scaling)', 'ভরের সাথে সোয়ার্জশিল্ড ব্যাসার্ধ Rₛ (সরলরেখা)')}
          </div>
          <div className="h-[210px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={result.rsVsMassCurve}>
                <CartesianGrid strokeDasharray="3 3" stroke={chart.grid} />
                <XAxis dataKey="solarMasses" stroke={chart.axis} fontSize={11} unit="M☉" />
                <YAxis stroke={chart.axis} fontSize={11} unit="km" />
                <Tooltip contentStyle={{ backgroundColor: chart.tooltipBg, borderColor: chart.tooltipBorder, fontSize: 12 }} />
                <Line type="monotone" dataKey="Rs_km" stroke={chart.primary} strokeWidth={2.5} dot={false} name="Rₛ (km)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      }
      metrics={[
        { label: 'Schwarzschild Rₛ', value: result.schwarzschildRadius_km.toFixed(2), unit: 'km', highlight: true },
        { label: bi('Ratio R / Rₛ', 'অনুপাত R / Rₛ'), value: result.radiusRatio.toFixed(2), unit: '×', highlight: true },
        { label: bi('Event Horizon State', 'অবস্থা'), value: result.isBlackHole ? bi('Black Hole', 'ব্ল্যাক হোল') : bi('Star / Body', 'সাধারণ বস্তু') },
        { label: 'Surface v_esc / c', value: result.surfaceEscapeRatioC.toFixed(3), unit: 'c' },
      ]}
      substitutions={[
        {
          label: 'Schwarzschild: Rₛ = 2GM/c²',
          expression: `2G × (${params.solarMasses} M☉) / c²`,
          result: `${result.schwarzschildRadius_km.toFixed(2)} km`,
        },
      ]}
    />
  );
};

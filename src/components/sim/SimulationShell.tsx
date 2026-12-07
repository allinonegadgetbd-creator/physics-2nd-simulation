import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Info,
  BookOpen,
  SlidersHorizontal,
  BarChart3,
  Activity,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { SimulationMeta } from '../../types/physics';
import { FormulaPanel } from './FormulaPanel';
import { QuizPanel } from './QuizPanel';

export interface LiveMetric {
  label: string;
  value: string;
  unit?: string;
  highlight?: boolean;
}

interface SimulationShellProps {
  meta: SimulationMeta;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onStepForward?: () => void;
  speed: number;
  onChangeSpeed: (s: number) => void;
  simTime?: number;
  maxTimeline?: number;
  onScrubTime?: (t: number) => void;
  controls: React.ReactNode;
  stage: React.ReactNode;
  graphs: React.ReactNode;
  metrics: LiveMetric[];
  substitutions: Array<{ label: string; expression: string; result: string }>;
  extraHeaderActions?: React.ReactNode;
}

type MobileTab = 'controls' | 'data' | 'graphs' | 'learn';

export const SimulationShell: React.FC<SimulationShellProps> = ({
  meta,
  isPlaying,
  onTogglePlay,
  onReset,
  onStepForward,
  speed,
  onChangeSpeed,
  simTime,
  maxTimeline = 10,
  onScrubTime,
  controls,
  stage,
  graphs,
  metrics,
  substitutions,
  extraHeaderActions,
}) => {
  const { progress, toggleBookmark, toggleCompletedSimulation, t, bi, playClickTone } = useApp();
  const [mobileTab, setMobileTab] = useState<MobileTab>('controls');
  const [fullscreen, setFullscreen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const isBookmarked = progress.bookmarkedSimulations.includes(meta.id);
  const isCompleted = progress.completedSimulations.includes(meta.id);

  return (
    <div
      className={
        fullscreen
          ? 'fixed inset-0 z-50 overflow-y-auto bg-slate-50 p-3 sm:p-5 dark:bg-[#0B1220]'
          : 'space-y-5'
      }
    >
      {/* Top Header Strip */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E] lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-medium">
              {bi(`Module ${String(meta.number).padStart(2, '0')}`, `সিমুলেশন ${meta.number}`)}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {meta.blueprintCoverage === 'full'
                ? bi('Full Blueprint Coverage', 'পূর্ণ ব্লুপ্রিন্ট কভারেজ')
                : meta.blueprintCoverage === 'conceptual'
                  ? bi('Conceptual Scale Model', 'ধারণাগত স্কেল মডেল')
                  : bi('Blueprint + Idealized Model', 'সমন্বিত আদর্শায়িত মডেল')}
            </span>
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
            {t(meta.title)}
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">{t(meta.subtitle)}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {extraHeaderActions}
          <button
            type="button"
            onClick={() => {
              playClickTone(520);
              onReset();
            }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {bi('Reset Example', 'টেক্সটবুক রিসেট')}
          </button>

          <button
            type="button"
            onClick={() => {
              playClickTone(600);
              toggleBookmark(meta.id);
            }}
            aria-label={bi('Bookmark simulation', 'বুকমার্ক')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              isBookmarked
                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-500/60 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{isBookmarked ? bi('Saved', 'সংরক্ষিত') : bi('Save', 'বুকমার্ক')}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playClickTone(720);
              toggleCompletedSimulation(meta.id);
            }}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              isCompleted
                ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:border-emerald-500/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isCompleted ? bi('Completed', 'সম্পন্ন') : bi('Mark Done', 'সম্পন্ন চিহ্নিত')}
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={bi('Toggle fullscreen', 'পূর্ণস্ক্রিন')}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Main Responsive Laboratory Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Controls (Desktop always visible) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E] space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                {bi('Experiment Controls', 'পরীক্ষার নিয়ন্ত্রণ')}
              </h2>
            </div>
            <div className="space-y-4">{controls}</div>
          </div>
        </aside>

        {/* Center: Stage + Universal Transport Bar + Graphs */}
        <section className="lg:col-span-6 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111A2E]">
            {/* Visual Stage */}
            <div className="relative w-full bg-slate-950/5 dark:bg-slate-950/60">
              {stage}
            </div>

            {/* Universal Playback & Speed Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-3 py-2.5 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playClickTone(580);
                    onTogglePlay();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {isPlaying ? bi('Pause', 'বিরতি') : bi('Play', 'চালান')}
                </button>

                {onStepForward && (
                  <button
                    type="button"
                    onClick={onStepForward}
                    disabled={isPlaying}
                    title={bi('Step Forward', 'এক ধাপ এগোন')}
                    aria-label={bi('Step Forward', 'এক ধাপ এগোন')}
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={onReset}
                  title={bi('Reset', 'রিসেট')}
                  aria-label={bi('Reset simulation', 'রিসেট')}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>

              {/* Speed Selector */}
              <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
                {[0.25, 0.5, 1, 2].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChangeSpeed(s)}
                    className={`min-h-[32px] rounded-md px-2 font-mono text-[11px] font-medium transition-colors ${
                      speed === s
                        ? 'bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-300'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Pause Timeline Inspector */}
            {!isPlaying && typeof simTime === 'number' && onScrubTime && (
              <div className="flex items-center gap-3 border-t border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-900/50">
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  t = {simTime.toFixed(2)}s
                </span>
                <input
                  type="range"
                  min={0}
                  max={maxTimeline}
                  step={0.05}
                  value={simTime % maxTimeline}
                  onChange={(e) => onScrubTime(parseFloat(e.target.value))}
                  aria-label="Inspect timeline"
                  className="lab-slider"
                />
              </div>
            )}
          </div>

          {/* Mobile Segmented App Deck (Thumb Friendly) */}
          <div className="lg:hidden space-y-4">
            <div className="grid grid-cols-4 gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-[#111A2E]">
              {(
                [
                  { id: 'controls', label: bi('Controls', 'নিয়ন্ত্রণ'), icon: SlidersHorizontal },
                  { id: 'data', label: bi('Live', 'মান ও সূত্র'), icon: Activity },
                  { id: 'graphs', label: bi('Graphs', 'গ্রাফ'), icon: BarChart3 },
                  { id: 'learn', label: bi('Learn', 'শিখুন'), icon: BookOpen },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = mobileTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileTab(tab.id)}
                    className={`flex min-h-[44px] flex-col items-center justify-center rounded-lg px-1 py-1.5 text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Icon className="h-4 w-4 mb-0.5" />
                    <span className="truncate">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {mobileTab === 'controls' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E] space-y-4">
                {controls}
              </div>
            )}

            {mobileTab === 'data' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-3 ${
                        m.highlight
                          ? 'border-sky-300 bg-sky-50/70 dark:border-sky-800 dark:bg-sky-950/30'
                          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111A2E]'
                      }`}
                    >
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
                      <div className="mt-1 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-white">
                        {m.value}{' '}
                        {m.unit && (
                          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                            {m.unit}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <FormulaPanel simulationId={meta.id} substitutions={substitutions} />
              </div>
            )}

            {mobileTab === 'graphs' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#111A2E]">
                {graphs}
              </div>
            )}

            {mobileTab === 'learn' && (
              <div className="space-y-4">
                <LearningAndAssumptions
                  meta={meta}
                  activeStep={activeStep}
                  setActiveStep={setActiveStep}
                />
                <QuizPanel questions={meta.quiz} />
              </div>
            )}
          </div>

          {/* Desktop Graphs Panel */}
          <div className="hidden lg:block rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
            {graphs}
          </div>
        </section>

        {/* Right: Live Measurements + Formula Substitution (Desktop) */}
        <aside className="hidden lg:block lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white border-b border-slate-100 pb-2.5 dark:border-slate-800">
              {bi('Live Measurements', 'তাৎক্ষণিক পরিমাপ')}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-baseline justify-between gap-2 rounded-lg border px-3 py-2 ${
                    m.highlight
                      ? 'border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30'
                      : 'border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                  }`}
                >
                  <span className="text-xs text-slate-600 dark:text-slate-400 truncate">{m.label}</span>
                  <span className="font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-white shrink-0">
                    {m.value}{' '}
                    {m.unit && (
                      <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                        {m.unit}
                      </span>
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white border-b border-slate-100 pb-2.5 mb-3 dark:border-slate-800">
              {bi('Formulas & Conditions', 'সূত্র ও শর্তাবলি')}
            </h2>
            <FormulaPanel simulationId={meta.id} substitutions={substitutions} />
          </div>
        </aside>
      </div>

      {/* Desktop Beginner Guide, Assumptions & Knowledge Check */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <LearningAndAssumptions meta={meta} activeStep={activeStep} setActiveStep={setActiveStep} />
        </div>
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {bi('Test Yourself', 'ধারণা যাচাই কুইজ')}
          </h2>
          <QuizPanel questions={meta.quiz} />
        </div>
      </div>
    </div>
  );
};

const LearningAndAssumptions: React.FC<{
  meta: SimulationMeta;
  activeStep: number;
  setActiveStep: (i: number) => void;
}> = ({ meta, activeStep, setActiveStep }) => {
  const { t, bi } = useApp();
  const current = meta.learningSteps[activeStep] ?? meta.learningSteps[0];

  return (
    <div className="space-y-4">
      {/* 8-Step Progressive Guide */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {bi('Guided 8-Step Discovery', 'ধাপে ধাপে শেখার নির্দেশিকা')}
          </h2>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {activeStep + 1} / {meta.learningSteps.length}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {meta.learningSteps.map((step, i) => (
            <button
              key={step.stepNumber}
              type="button"
              onClick={() => setActiveStep(i)}
              className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                i === activeStep
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {step.stepNumber}. {t(step.title)}
            </button>
          ))}
        </div>

        {current && (
          <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/50">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {current.stepNumber}. {t(current.title)}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(current.body)}
            </p>
          </div>
        )}

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Real-World Connection', 'বাস্তব জীবনের উদাহরণ')}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(meta.realWorldExample)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-900 dark:text-white">
              {bi('Worked Numerical Example', 'গাণিতিক উদাহরণ')}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {t(meta.workedExample.problem)}
            </p>
            <p className="mt-1 font-mono text-[11px] text-sky-700 dark:text-sky-300">
              {t(meta.workedExample.steps)}
            </p>
          </div>
        </div>
      </div>

      {/* Mandatory Model Assumptions & Limitations */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
          <Info className="h-4 w-4 shrink-0" />
          {bi('Model Assumptions & Limitations (Required)', 'ভৌত মডেলের অনুমান ও সীমাবদ্ধতা')}
        </div>
        <ul className="mt-2 space-y-1 text-xs text-amber-900/90 dark:text-amber-200/90 list-disc pl-4">
          {meta.assumptions.map((a, i) => (
            <li key={i}>{t(a)}</li>
          ))}
          {meta.recommendedAdditions.map((r, i) => (
            <li key={`rec-${i}`} className="text-sky-800 dark:text-sky-300">
              {t(r)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

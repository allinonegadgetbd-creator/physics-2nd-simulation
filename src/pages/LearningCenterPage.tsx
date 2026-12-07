import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Flame, FlaskConical, Lightbulb, Sparkles, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHAPTERS } from '../data/curriculumChapters';
import { FORMULAS } from '../data/curriculumFormulas';
import { SIMULATIONS, getSimulationById } from '../data/curriculumSimulations';
import { QuizPanel } from '../components/sim/QuizPanel';
import { ParamSlider } from '../components/sim/ParamSlider';
import type { QuizQuestion, SimulationId } from '../types/physics';

const CONDITION_QUIZ: QuizQuestion[] = [
  {
    id: 'q-cond-1',
    question: {
      en: 'Under what exact condition does ΔQ = ΔW hold in thermodynamics?',
      bn: 'তাপগতিবিদ্যায় ঠিক কোন শর্তে ΔQ = ΔW প্রযোজ্য হয়?',
    },
    options: [
      { en: 'Isothermal process of an ideal gas (ΔU = 0)', bn: 'আদর্শ গ্যাসের সমতাপীয় প্রক্রিয়া (ΔU = 0)' },
      { en: 'Adiabatic expansion of any gas', bn: 'যেকোনো গ্যাসের রুদ্ধতাপীয় প্রসারণ' },
      { en: 'Isochoric heating in a rigid tank', bn: 'দৃঢ় পাত্রে সমআয়তন উত্তাপন' },
      { en: 'Real gas near condensation point', bn: 'ঘনীভবনের কাছাকাছি বাস্তব গ্যাস' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'For an ideal gas, internal energy U depends solely on temperature T. Constant T gives ΔU = 0, reducing the First Law ΔQ = ΔU + ΔW to ΔQ = ΔW.',
      bn: 'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি কেবল তাপমাত্রার ওপর নির্ভর করে। তাপমাত্রা স্থির থাকলে ΔU = 0 হয়, ফলে ΔQ = ΔW।',
    },
    conditionNote: {
      en: 'Condition: Ideal gas + constant T',
      bn: 'শর্ত: আদর্শ গ্যাস ও স্থির তাপমাত্রা T',
    },
  },
  {
    id: 'q-cond-2',
    question: {
      en: 'When are Vrms = V₀/√2 and V_avg(half-cycle) = 0.637·V₀ valid?',
      bn: 'Vrms = V₀/√2 এবং অর্ধ-চক্র গড় V_avg = 0.637·V₀ কখন প্রযোজ্য?',
    },
    options: [
      { en: 'Only for pure sinusoidal AC waveforms', bn: 'কেবল বিশুদ্ধ সাইনুসয়ডাল (Sinusoidal) AC তরঙ্গে' },
      { en: 'For any square or sawtooth pulse', bn: 'যেকোনো বর্গাকার বা করাত-দাঁত তরঙ্গে' },
      { en: 'Only for steady DC batteries', bn: 'কেবল স্থির DC ব্যাটারিতে' },
      { en: 'Only when resistance R = 0 Ω', bn: 'কেবল রোধ R = 0 Ω হলে' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The factors 1/√2 ≈ 0.707 and 2/π ≈ 0.637 come from integrating sin²(ωt) and sin(ωt). Non-sinusoidal signals have different form factors.',
      bn: '1/√2 এবং 2/π গুণকগুলো সাইন তরঙ্গের সমাকলন থেকে আসে; অন্য আকৃতির তরঙ্গের ক্ষেত্রে মান ভিন্ন হয়।',
    },
    conditionNote: {
      en: 'Condition: Pure sinusoidal AC source',
      bn: 'শর্ত: বিশুদ্ধ সাইন তরঙ্গ',
    },
  },
  {
    id: 'q-cond-3',
    question: {
      en: 'Why must temperatures T₁ and T₂ in η = 1 − T₂/T₁ be entered in Kelvin instead of Celsius?',
      bn: 'কার্নো দক্ষতার সূত্র η = 1 − T₂/T₁-এ তাপমাত্রা সেলসিয়াসে না নিয়ে কেলভিনে নিতে হয় কেন?',
    },
    options: [
      { en: 'Carnot ratio depends on absolute thermodynamic zero (0 K)', bn: 'কার্নো অনুপাত পরম শূন্য (0 K) তাপমাত্রার ওপর ভিত্তি করে গঠিত' },
      { en: 'Kelvin values are always smaller numbers', bn: 'কেলভিনের সংখ্যা সর্বদা ছোট' },
      { en: 'Celsius only works for solids', bn: 'সেলসিয়াস কেবল কঠিন পদার্থের জন্য' },
      { en: 'It avoids multiplying by R', bn: 'R দিয়ে গুণ এড়ানোর জন্য' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'Temperature ratios only have physical meaning on an absolute scale starting at 0 K. Using 0 °C would cause division by zero or negative ratios.',
      bn: 'তাপমাত্রার অনুপাত কেবল পরম কেলভিন স্কেলে অর্থবহ; 0°C দিলে অসংজ্ঞায়িত ভাগফল চলে আসে।',
    },
    conditionNote: {
      en: 'Condition: Reversible Carnot cycle + absolute Kelvin T',
      bn: 'শর্ত: প্রত্যাবর্তী কার্নো চক্র ও পরম কেলভিন স্কেল',
    },
  },
  {
    id: 'q-cond-4',
    question: {
      en: 'When does classical kinetic energy K = ½mv² fail and require K = (γ − 1)mc²?',
      bn: 'কখন চিরায়ত গতিশক্তি K = ½mv² ব্যর্থ হয় এবং আপেক্ষিক K = (γ − 1)mc² ব্যবহার করতে হয়?',
    },
    options: [
      { en: 'When particle speed v becomes a significant fraction of c (e.g. v > 0.1c)', bn: 'যখন বেগ v আলোর বেগের উল্লেখযোগ্য ভগ্নাংশে (যেমন > 0.1c) পৌঁছায়' },
      { en: 'Whenever mass m is greater than 1 kg', bn: 'যখন ভর m > 1 kg হয়' },
      { en: 'Only inside capacitors', bn: 'কেবল ধারকের ভেতরে' },
      { en: 'When temperature is below 0°C', bn: 'তাপমাত্রা 0°C-এর নিচে নামলে' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'At low speeds v ≪ c, (γ − 1)mc² ≈ ½mv². As v approaches c, γ diverges rapidly so classical ½mv² dramatically underestimates true kinetic energy.',
      bn: 'v ≪ c হলে (γ − 1)mc² ≈ ½mv², কিন্তু v বাড়তে থাকলে γ দ্রুত বাড়ে বলে চিরায়ত সূত্র কাজ করে না।',
    },
    conditionNote: {
      en: 'Condition: Special relativity (inertial frames, v comparable to c)',
      bn: 'শর্ত: জড় প্রসঙ্গ কাঠামো ও উচ্চ বেগ v ~ c',
    },
  },
  {
    id: 'q-cond-5',
    question: {
      en: 'Which assumption allows us to write 1/f = 1/u + 1/v for a spherical lens?',
      bn: 'কোন অনুমানের ভিত্তিতে লেন্সের ক্ষেত্রে 1/f = 1/u + 1/v লেখা যায়?',
    },
    options: [
      { en: 'Thin lens with small-angle paraxial rays near the principal axis', bn: 'পাতলা লেন্স এবং প্রধান অক্ষের কাছাকাছি ক্ষুদ্র কোণের উপাক্ষীয় রশ্মি' },
      { en: 'Thick lens with wide-angle rays at 60°', bn: 'পুরু লেন্স ও ৬০° প্রশস্ত কোণের রশ্মি' },
      { en: 'Total internal reflection inside a prism', bn: 'প্রিজমের পূর্ণ অভ্যন্তরীণ প্রতিফলন' },
      { en: 'Monochromatic laser diffraction through a narrow slit', bn: 'সরু চিরে লেজার আলোর অপবর্তন' },
    ],
    correctIndex: 0,
    explanation: {
      en: 'The thin-lens equation assumes negligible lens thickness and small paraxial angles (sin θ ≈ θ). Wide-angle thick lenses exhibit spherical aberration.',
      bn: 'পাতলা লেন্স ও উপাক্ষীয় রশ্মি (sin θ ≈ θ) ধরলে তবেই 1/f = 1/u + 1/v প্রযোজ্য হয়।',
    },
    conditionNote: {
      en: 'Condition: Thin lens + paraxial rays + sign convention',
      bn: 'শর্ত: পাতলা লেন্স ও উপাক্ষীয় রশ্মি',
    },
  },
];

export const LearningCenterPage: React.FC = () => {
  const { progress, toggleCompletedConcept, t, bi } = useApp();
  const [selectedSimId, setSelectedSimId] = useState<SimulationId>('sim-01');
  const [activeTab, setActiveTab] = useState<'concepts' | 'energy-compare' | 'condition-quiz'>('concepts');

  // Cross-domain Energy Flow Comparator state (Section 6)
  const [pressureKPa, setPressureKPa] = useState(120);
  const [deltaVL, setDeltaVL] = useState(5);
  const [dcVolt, setDcVolt] = useState(12);
  const [dcCurr, setDcCurr] = useState(2.5);
  const [dcSec, setDcSec] = useState(20);
  const [inductMH, setInductMH] = useState(400);
  const [inductI, setInductI] = useState(40);

  const selectedSim = getSimulationById(selectedSimId);
  const chapter = CHAPTERS.find((c) => c.id === selectedSim.chapterId) || CHAPTERS[0];
  const simFormulas = useMemo(
    () => FORMULAS.filter((f) => f.simulationId === selectedSimId),
    [selectedSimId]
  );
  const isConceptDone = progress.completedConcepts.includes(selectedSimId);

  const thermoWorkJ = pressureKPa * 1000 * (deltaVL * 1e-3);
  const electricalJ = dcVolt * dcCurr * dcSec;
  const inductiveJ = 0.5 * (inductMH * 1e-3) * inductI * inductI;
  const maxEnergy = Math.max(thermoWorkJ, electricalJ, inductiveJ, 1);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            {bi('Guided Theory & Cross-Topic Labs', 'নির্দেশিত তত্ত্ব ও আন্তঃঅধ্যায় ল্যাব')}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {bi('Learning Center', 'শিক্ষা কেন্দ্র')}
          </h1>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
            {bi(
              'Step-by-step concept notes, worked examples, cross-domain energy comparisons, and formula condition checks.',
              'সহজ ভাষায় ধারণা, বাস্তব উদাহরণ, গাণিতিক সমস্যা, শক্তির তুলনা এবং সূত্রের শর্ত যাচাই।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'concepts', label: bi('Concept Explorer', 'ধারণা অন্বেষণ'), icon: BookOpen },
            { id: 'energy-compare', label: bi('Same Energy, Different Forms', 'একই শক্তি, ভিন্ন রূপ'), icon: Zap },
            { id: 'condition-quiz', label: bi('Condition Quiz', 'শর্ত শনাক্তকরণ কুইজ'), icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111A2E] dark:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === 'concepts' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left selector list */}
          <aside className="lg:col-span-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#111A2E] max-h-[680px] overflow-y-auto">
            <div className="px-2 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              {bi('17 Integrated Modules', '১৭টি সমন্বিত মডিউল')} ({progress.completedConcepts.length}/17)
            </div>
            {SIMULATIONS.map((sim) => {
              const active = sim.id === selectedSimId;
              const learned = progress.completedConcepts.includes(sim.id);
              const simChapter = CHAPTERS.find((c) => c.id === sim.chapterId);
              return (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => setSelectedSimId(sim.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-sky-500 bg-sky-50 dark:border-sky-400 dark:bg-sky-950/40'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      {String(sim.number).padStart(2, '0')} · {simChapter ? t(simChapter.title) : sim.chapterId}
                    </div>
                    <div className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {t(sim.title)}
                    </div>
                  </div>
                  {learned && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />}
                </button>
              );
            })}
          </aside>

          {/* Right detail pane */}
          <div className="lg:col-span-8 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {bi(`Module ${selectedSim.number}`, `মডিউল ${selectedSim.number}`)} · {t(chapter.title)}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {t(selectedSim.title)}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {t(selectedSim.subtitle)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCompletedConcept(selectedSim.id)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      isConceptDone
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {isConceptDone ? bi('Concept Learned', 'শেখা সম্পন্ন') : bi('Mark Learned', 'শেখা হয়েছে')}
                  </button>
                  <Link
                    to={`/lab/${selectedSim.id}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
                  >
                    <FlaskConical className="h-4 w-4" />
                    {bi('Open Simulation', 'সিমুলেশন খুলুন')}
                  </Link>
                </div>
              </div>

              {/* Simple Intuition + Real-World Example */}
              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400">
                    <Lightbulb className="h-4 w-4" />
                    {bi('Core Intuition', 'মূল ধারণা')}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {t(selectedSim.learningSteps[0]?.body || selectedSim.subtitle)}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {selectedSim.objectives.map((obj, idx) => (
                      <li key={idx}>• {t(obj)}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                    <Flame className="h-4 w-4" />
                    {bi('Real-World Connection', 'বাস্তব জীবনের উদাহরণ')}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {t(selectedSim.realWorldExample)}
                  </p>
                </div>
              </div>

              {/* Worked Numerical Example */}
              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/40">
                <div className="text-xs font-semibold text-slate-900 dark:text-white">
                  {bi('Worked Numerical Example', 'গাণিতিক উদাহরণ')}
                </div>
                <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                  {t(selectedSim.workedExample.problem)}
                </p>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {t(selectedSim.workedExample.steps)}
                </p>
                <div className="mt-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {bi('Answer:', 'উত্তর:')} {selectedSim.workedExample.answer}
                </div>
              </div>
            </div>

            {/* Key Formulas Breakdown */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {bi('Key Equations & Validity Conditions', 'মূল সূত্র ও প্রয়োগের শর্ত')}
                </h3>
                <Link to="/formulas" className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {bi('All Formulas →', 'সকল সূত্র →')}
                </Link>
              </div>
              <div className="mt-3 space-y-3">
                {simFormulas.map((f) => (
                  <div
                    key={f.id}
                    className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-900 dark:text-white">{t(f.name)}</span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {f.sourceTag === 'recommended' ? bi('Recommended Addition', 'সুপারিশকৃত') : bi('Blueprint', 'ব্লুপ্রিন্ট')}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-semibold text-sky-700 dark:text-sky-300">
                      {f.expression}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{t(f.meaning)}</p>
                    <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">
                      {bi('Condition:', 'শর্ত:')} {t(f.conditions)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Concept Quiz */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
              <h3 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
                {bi('Concept Check', 'ধারণা যাচাই কুইজ')}
              </h3>
              <QuizPanel questions={selectedSim.quiz} />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'energy-compare' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111A2E] space-y-6">
          <div>
            <p className="text-xs font-mono text-sky-700 dark:text-sky-400">
              {bi('Cross-Cutting Module §6.1', 'সমন্বিত মডিউল ৬.১')}
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {bi('Same Energy, Different Forms', 'একই শক্তি, ভিন্ন রূপ')}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {bi(
                'Compare mechanical gas expansion work, DC electrical energy, and inductive magnetic field energy side by side in Joules.',
                'তাপগতিবিদ্যার যান্ত্রিক কাজ, DC তড়িৎ শক্তি এবং ইন্ডাক্টরের চৌম্বক শক্তিকে একসঙ্গে জুল (J) এককে তুলনা করো।'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Domain 1: Thermodynamics */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  {bi('1. Thermal Expansion Work', '১. তাপগতীয় প্রসারণ কাজ')}
                </span>
                <Link to="/lab/sim-01" className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  Sim 01 <ArrowRight className="inline h-3 w-3" />
                </Link>
              </div>
              <div className="font-mono text-xs text-slate-600 dark:text-slate-300">W = P · ΔV</div>
              <ParamSlider
                label={bi('Constant Pressure P', 'স্থির চাপ P')}
                value={pressureKPa}
                min={50}
                max={300}
                step={10}
                unit="kPa"
                onChange={setPressureKPa}
              />
              <ParamSlider
                label={bi('Volume Change ΔV', 'আয়তন পরিবর্তন ΔV')}
                value={deltaVL}
                min={1}
                max={15}
                step={0.5}
                unit="L"
                onChange={setDeltaVL}
              />
              <div className="rounded-lg bg-white p-3 dark:bg-slate-950/60">
                <div className="text-[11px] text-slate-500">{bi('Work Output', 'কৃত কাজ')}</div>
                <div className="font-mono text-xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {thermoWorkJ.toFixed(1)} J
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full bg-amber-500 transition-all"
                    style={{ width: `${(thermoWorkJ / maxEnergy) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Domain 2: DC Electrical Energy */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-700 dark:text-sky-400">
                  {bi('2. DC Electrical Energy', '২. DC তড়িৎ শক্তি')}
                </span>
                <Link to="/lab/sim-04" className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  Sim 04 <ArrowRight className="inline h-3 w-3" />
                </Link>
              </div>
              <div className="font-mono text-xs text-slate-600 dark:text-slate-300">W = V · I · t</div>
              <ParamSlider
                label={bi('Voltage V', 'ভোল্টেজ V')}
                value={dcVolt}
                min={3}
                max={24}
                step={1}
                unit="V"
                onChange={setDcVolt}
              />
              <ParamSlider
                label={bi('Current I', 'প্রবাহ I')}
                value={dcCurr}
                min={0.5}
                max={10}
                step={0.5}
                unit="A"
                onChange={setDcCurr}
              />
              <ParamSlider
                label={bi('Duration t', 'সময় t')}
                value={dcSec}
                min={5}
                max={60}
                step={5}
                unit="s"
                onChange={setDcSec}
              />
              <div className="rounded-lg bg-white p-3 dark:bg-slate-950/60">
                <div className="text-[11px] text-slate-500">{bi('Electrical Energy', 'ব্যয়িত তড়িৎ শক্তি')}</div>
                <div className="font-mono text-xl font-bold tabular-nums text-sky-600 dark:text-sky-400">
                  {electricalJ.toFixed(1)} J
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full bg-sky-500 transition-all"
                    style={{ width: `${(electricalJ / maxEnergy) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Domain 3: Inductive Magnetic Energy */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {bi('3. Magnetic Field Energy', '৩. চৌম্বক ক্ষেত্র শক্তি')}
                </span>
                <Link to="/lab/sim-09" className="text-[11px] font-medium text-sky-700 dark:text-sky-400">
                  Sim 09 <ArrowRight className="inline h-3 w-3" />
                </Link>
              </div>
              <div className="font-mono text-xs text-slate-600 dark:text-slate-300">U_L = ½ · L · I²</div>
              <ParamSlider
                label={bi('Inductance L', 'আবেশাঙ্ক L')}
                value={inductMH}
                min={50}
                max={1000}
                step={50}
                unit="mH"
                onChange={setInductMH}
              />
              <ParamSlider
                label={bi('Coil Current I', 'কুণ্ডলীর প্রবাহ I')}
                value={inductI}
                min={5}
                max={60}
                step={1}
                unit="A"
                onChange={setInductI}
              />
              <div className="rounded-lg bg-white p-3 dark:bg-slate-950/60">
                <div className="text-[11px] text-slate-500">{bi('Stored Magnetic Energy', 'সঞ্চিত চৌম্বক শক্তি')}</div>
                <div className="font-mono text-xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                  {inductiveJ.toFixed(1)} J
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${(inductiveJ / maxEnergy) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
            {bi(
              'Key Takeaway: Whether gas expands against a piston, current heats a resistor, or magnetic flux builds inside a coil, energy is always measured in Joules (J) and obeys conservation across transformations.',
              'মূল শিক্ষা: গ্যাস পিস্টন ঠেলুক, রোধের মধ্য দিয়ে তড়িৎ যাক বা কুণ্ডলীতে চৌম্বক ক্ষেত্র তৈরি হোক—প্রতিটি ক্ষেত্রেই শক্তি জুল (J) এককে পরিমাপ হয় এবং রূপান্তরের সময় নিত্যতা মেনে চলে।'
            )}
          </div>
        </section>
      )}

      {activeTab === 'condition-quiz' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-[#111A2E] space-y-4">
          <div>
            <p className="text-xs font-mono text-sky-700 dark:text-sky-400">
              {bi('Cross-Cutting Module §6.4', 'সমন্বিত মডিউল ৬.৪')}
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {bi('Formula Condition Identification Quiz', 'সূত্রের শর্ত শনাক্তকরণ কুইজ')}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {bi(
                'Identify when a physics formula is valid — and when model assumptions break down.',
                'একটি সূত্র কখন প্রযোজ্য এবং কোন শর্ত ভাঙলে সূত্রটি আর কাজ করে না তা যাচাই করো।'
              )}
            </p>
          </div>
          <QuizPanel questions={CONDITION_QUIZ} />
        </section>
      )}
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Compass, FlaskConical, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHAPTERS } from '../data/curriculumChapters';
import { SIMULATIONS, getSimulationById } from '../data/curriculumSimulations';
import { PWAInstallButton } from '../components/pwa/PWAComponents';

export const DashboardPage: React.FC = () => {
  const { progress, t, bi, prefs, toggleTheme, toggleLanguage } = useApp();

  const totalSims = SIMULATIONS.length;
  const completedCount = progress.completedSimulations.length;
  const pct = Math.round((completedCount / totalSims) * 100);

  const continueSimId = progress.recentSimulations[0] || 'sim-01';
  const continueSim = getSimulationById(continueSimId);
  const recentSims = progress.recentSimulations.map((id) => getSimulationById(id));
  const popularSims = ['sim-01', 'sim-04', 'sim-10', 'sim-11', 'sim-13', 'sim-17'].map((id) =>
    getSimulationById(id)
  );

  return (
    <div className="space-y-8">
      {/* Hero / Welcome Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 dark:border-slate-800 dark:bg-[#111A2E]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
              {bi('Interactive Virtual Physics Laboratory', 'ইন্টার‌্যাক্টিভ ভার্চুয়াল পদার্থবিজ্ঞান ল্যাব')}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {bi('Explore Physics. Experiment. Understand.', 'পদার্থবিজ্ঞান অন্বেষণ করো। পরীক্ষা করো। অনুধাবন করো।')}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {bi(
                'Change real physical parameters, observe live animations and graphs, and connect mathematical formulas to physical intuition across 17 interactive experiments.',
                'সূত্র মুখস্থ নয়—চলক পরিবর্তন করে অ্যানিমেশন, তাৎক্ষণিক হিসাব ও গ্রাফের মাধ্যমে ১৭টি সমন্বিত পরীক্ষায় পদার্থবিজ্ঞানের সম্পর্ক বোঝো।'
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to={`/lab/${continueSim.id}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <Play className="h-4 w-4" />
                {bi('Launch Physics Lab', 'ফিজিক্স ল্যাব চালু করুন')}
              </Link>
              <Link
                to="/chapters"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Compass className="h-4 w-4" />
                {bi('Browse 12 Chapters', '১২টি অধ্যায় দেখুন')}
              </Link>
              <PWAInstallButton compact />
            </div>
          </div>

          {/* Quick Theme / Language & Overall Progress */}
          <div className="w-full lg:w-80 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {bi('Learning Progress', 'শেখার অগ্রগতি')}
              </span>
              <span className="font-mono text-sm font-bold tabular-nums text-sky-700 dark:text-sky-400">
                {pct}%
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 text-center">
              <div>
                <div className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {totalSims}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {bi('Modules', 'মডিউল')}
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                  {completedCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {bi('Done', 'সম্পন্ন')}
                </div>
              </div>
              <div>
                <div className="font-mono text-lg font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {progress.bookmarkedSimulations.length}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {bi('Saved', 'সংরক্ষিত')}
                </div>
              </div>
            </div>
            <div className="flex gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
              <button
                type="button"
                onClick={toggleLanguage}
                className="flex-1 min-h-[38px] rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {prefs.language === 'en' ? 'বাংলা / EN' : 'EN / বাংলা'}
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex-1 min-h-[38px] rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {prefs.theme === 'dark' ? bi('Light Mode', 'লাইট মোড') : bi('Dark Mode', 'ডার্ক মোড')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Continue Learning + Recently Explored */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E] flex flex-col justify-between">
          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {bi('Continue Learning', 'শেখা চালিয়ে যান')}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {String(continueSim.number).padStart(2, '0')}. {t(continueSim.title)}
            </h2>
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(continueSim.subtitle)}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
            <Link
              to={`/lab/${continueSim.id}`}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400"
            >
              {bi('Resume Experiment', 'পরীক্ষা চালু করুন')}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/progress"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <Bookmark className="h-3.5 w-3.5" />
              {bi('View Bookmarks', 'বুকমার্ক দেখুন')}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              {bi('Recently Explored & Quick Jump', 'সাম্প্রতিক সিমুলেশন')}
            </h2>
            <Link to="/learn" className="text-xs font-medium text-sky-700 dark:text-sky-400">
              {bi('Learning Center →', 'শিক্ষা কেন্দ্র →')}
            </Link>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {(recentSims.length > 0 ? recentSims : popularSims.slice(0, 4)).slice(0, 4).map((sim) => {
              const done = progress.completedSimulations.includes(sim.id);
              return (
                <Link
                  key={sim.id}
                  to={`/lab/${sim.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 hover:border-sky-500 transition-colors dark:border-slate-800 dark:hover:border-sky-500"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {bi(`Sim ${String(sim.number).padStart(2, '0')}`, `সিমুলেশন ${sim.number}`)}
                    </div>
                    <div className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                      {t(sim.title)}
                    </div>
                  </div>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <FlaskConical className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recommended & Popular Simulations */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {bi('Recommended Experiments', 'প্রস্তাবিত পরীক্ষাসমূহ')}
          </h2>
          <Link to="/chapters" className="text-xs font-semibold text-sky-700 dark:text-sky-400">
            {bi('All 17 Simulations →', 'সকল ১৭টি সিমুলেশন →')}
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularSims.map((sim) => (
            <Link
              key={sim.id}
              to={`/lab/${sim.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-4 transition-colors hover:border-sky-500 dark:border-slate-800 dark:bg-[#111A2E] dark:hover:border-sky-400"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono">
                  {String(sim.number).padStart(2, '0')} · {sim.chapterId}
                </span>
                <span>{sim.blueprintCoverage}</span>
              </div>
              <h3 className="mt-1.5 text-sm font-bold text-slate-900 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
                {t(sim.title)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400 line-clamp-2">
                {t(sim.subtitle)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Chapter Exploration Grid */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {bi('Syllabus Chapters (Complete Blueprint)', 'অধ্যায়সমূহ (পূর্ণাঙ্গ ব্লুপ্রিন্ট)')}
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((ch) => (
            <Link
              key={ch.id}
              to={`/lab/${ch.simulationIds[0]}`}
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-sky-500 transition-colors dark:border-slate-800 dark:bg-[#111A2E]"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono">§{ch.pdfSection}</span>
                <span>
                  {ch.simulationIds.length} {bi('sim', 'সিম')}
                </span>
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                {t(ch.title)}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
                {ch.concepts.map((c) => t(c)).join(' · ')}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

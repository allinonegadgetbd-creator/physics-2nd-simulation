import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Bookmark, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHAPTERS } from '../data/curriculumChapters';
import { SIMULATIONS, getSimulationById } from '../data/curriculumSimulations';

export const ProgressPage: React.FC = () => {
  const { progress, toggleBookmark, toggleCompletedSimulation, t, bi } = useApp();

  const totalSims = SIMULATIONS.length;
  const completedCount = progress.completedSimulations.length;
  const conceptCount = progress.completedConcepts.length;
  const quizKeys = Object.keys(progress.quizAnswers);
  const quizCorrect = quizKeys.filter((k) => progress.quizAnswers[k].correct).length;
  const overallPct = Math.round((completedCount / totalSims) * 100);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          {bi('Personal Learning Record', 'ব্যক্তিগত শেখার পরিসংখ্যান')}
        </p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {bi('Progress & Bookmarks', 'অগ্রগতি ও বুকমার্ক')}
        </h1>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {bi('Labs Completed', 'সম্পন্ন ল্যাব')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-700 dark:text-sky-400">
            {completedCount}/{totalSims}
          </div>
          <div className="mt-1 text-[11px] font-mono text-slate-500">{overallPct}%</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {bi('Concepts Learned', 'শেখা ধারণা')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {conceptCount}/{totalSims}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {bi('Bookmarked Labs', 'সংরক্ষিত ল্যাব')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-amber-600 dark:text-amber-400">
            {progress.bookmarkedSimulations.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {bi('Quiz Accuracy', 'কুইজ সঠিকতা')}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {quizKeys.length > 0 ? `${quizCorrect}/${quizKeys.length}` : '0/0'}
          </div>
        </div>
      </div>

      {/* Bookmarked & Recent Grids */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Bookmark className="h-4 w-4 text-amber-500" />
            {bi('Bookmarked Simulations', 'বুকমার্ক করা সিমুলেশন')}
          </div>
          {progress.bookmarkedSimulations.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {bi('No bookmarks yet. Tap the bookmark button inside any simulation lab.', 'এখনও কোনো বুকমার্ক নেই। যেকোনো ল্যাব থেকে বুকমার্ক যোগ করো।')}
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {progress.bookmarkedSimulations.map((simId) => {
                const sim = getSimulationById(simId);
                return (
                  <div
                    key={simId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                  >
                    <Link to={`/lab/${sim.id}`} className="min-w-0 flex-1">
                      <div className="font-mono text-[10px] text-slate-500">
                        {bi(`Sim ${String(sim.number).padStart(2, '0')}`, `সিমুলেশন ${sim.number}`)}
                      </div>
                      <div className="truncate text-xs font-semibold text-slate-900 dark:text-white hover:text-sky-600">
                        {t(sim.title)}
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(sim.id)}
                      aria-label={bi('Remove bookmark', 'বুকমার্ক সরান')}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-rose-600 dark:hover:bg-slate-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Clock className="h-4 w-4 text-sky-500" />
            {bi('Recent Activity', 'সাম্প্রতিক কার্যক্রম')}
          </div>
          {progress.recentSimulations.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              {bi('Launch any experiment to start recording your activity.', 'কার্যক্রম সংরক্ষণ করতে একটি পরীক্ষা চালু করো।')}
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {progress.recentSimulations.map((simId) => {
                const sim = getSimulationById(simId);
                const done = progress.completedSimulations.includes(sim.id);
                return (
                  <div
                    key={simId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
                  >
                    <Link to={`/lab/${sim.id}`} className="min-w-0 flex-1">
                      <div className="font-mono text-[10px] text-slate-500">
                        {bi(`Sim ${String(sim.number).padStart(2, '0')}`, `সিমুলেশন ${sim.number}`)}
                      </div>
                      <div className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                        {t(sim.title)}
                      </div>
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompletedSimulation(sim.id)}
                      className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 text-[11px] font-medium ${
                        done
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {done ? bi('Done', 'সম্পন্ন') : bi('Mark Done', 'চিহ্নিত করুন')}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Chapter-by-chapter completion */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E]">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-4">
          <Award className="h-4 w-4 text-emerald-500" />
          {bi('Chapter Completion Breakdown (12 Chapters)', 'অধ্যায়ভিত্তিক অগ্রগতি (১২টি অধ্যায়)')}
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((ch) => {
            const doneInChapter = ch.simulationIds.filter((id) =>
              progress.completedSimulations.includes(id)
            ).length;
            const totalInChapter = ch.simulationIds.length;
            const chPct = Math.round((doneInChapter / totalInChapter) * 100);
            return (
              <Link
                key={ch.id}
                to={`/lab/${ch.simulationIds[0]}`}
                className="rounded-xl border border-slate-200 p-3.5 hover:border-sky-500 transition-colors dark:border-slate-800"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {ch.order}. {t(ch.title)}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-500">
                    {doneInChapter}/{totalInChapter}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all"
                    style={{ width: `${chPct}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
};

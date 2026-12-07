import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHAPTERS } from '../data/curriculumChapters';
import { getSimulationById } from '../data/curriculumSimulations';

export const ChaptersPage: React.FC = () => {
  const { progress, t, bi } = useApp();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'pending'>('all');

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      const doneCount = ch.simulationIds.filter((id) =>
        progress.completedSimulations.includes(id)
      ).length;
      const isComplete = doneCount === ch.simulationIds.length;

      if (statusFilter === 'completed' && !isComplete) return false;
      if (statusFilter === 'pending' && isComplete) return false;

      if (!q) return true;
      const text = `${ch.title.en} ${ch.title.bn} ${ch.description.en} ${ch.description.bn} ${ch.concepts
        .map((c) => `${c.en} ${c.bn}`)
        .join(' ')}`.toLowerCase();
      return text.includes(q);
    });
  }, [query, statusFilter, progress.completedSimulations]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {bi('Chapters Explorer', 'অধ্যায় অনুসন্ধান')}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {bi(
              'All 12 Physics chapters and 17 integrated simulations mapped directly from the blueprint.',
              'ব্লুপ্রিন্ট অনুযায়ী ১২টি অধ্যায় ও ১৭টি সমন্বিত সিমুলেশন মডিউল।'
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={bi('Search chapters or concepts…', 'অধ্যায় বা ধারণা খুঁজুন…')}
              aria-label="Search chapters"
              className="min-h-[42px] w-full sm:w-64 rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          <div className="flex rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900">
            {(
              [
                { id: 'all', label: bi('All', 'সব') },
                { id: 'completed', label: bi('Completed', 'সম্পন্ন') },
                { id: 'pending', label: bi('Remaining', 'বাকি') },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`min-h-[34px] rounded-md px-3 text-xs font-medium ${
                  statusFilter === f.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredChapters.map((ch) => {
          const doneCount = ch.simulationIds.filter((id) =>
            progress.completedSimulations.includes(id)
          ).length;
          const isComplete = doneCount === ch.simulationIds.length;

          return (
            <div
              key={ch.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono">
                    {bi(`Chapter ${String(ch.order).padStart(2, '0')} · §${ch.pdfSection}`, `অধ্যায় ${ch.order} · §${ch.pdfSection}`)}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    {isComplete && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
                    {doneCount}/{ch.simulationIds.length} {bi('completed', 'সম্পন্ন')}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t(ch.title)}</h2>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(ch.description)}
                </p>

                <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                  {ch.concepts.map((c) => t(c)).join(' · ')}
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                {ch.simulationIds.map((simId) => {
                  const sim = getSimulationById(simId);
                  const simDone = progress.completedSimulations.includes(simId);
                  return (
                    <Link
                      key={simId}
                      to={`/lab/${simId}`}
                      className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:border-sky-500 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-sky-400"
                    >
                      <span className="truncate">
                        {String(sim.number).padStart(2, '0')}. {t(sim.title)}
                      </span>
                      <span className="flex items-center gap-1.5 text-sky-700 dark:text-sky-400 shrink-0 ml-2">
                        {simDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                        {bi('Explore', 'চালান')}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

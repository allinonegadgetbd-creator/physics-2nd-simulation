import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CHAPTERS } from '../data/curriculumChapters';
import { FORMULAS } from '../data/curriculumFormulas';
import { getSimulationById } from '../data/curriculumSimulations';

export const FormulasPage: React.FC = () => {
  const { t, bi } = useApp();
  const [query, setQuery] = useState('');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'blueprint' | 'recommended'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((f) => {
      if (chapterFilter !== 'all' && f.chapterId !== chapterFilter) return false;
      if (sourceFilter !== 'all' && f.sourceTag !== sourceFilter) return false;
      if (!q) return true;
      const hay = `${f.name.en} ${f.name.bn} ${f.expression} ${f.meaning.en} ${f.meaning.bn}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, chapterFilter, sourceFilter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {bi('Formula Explorer', 'সূত্র ভান্ডার')}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {bi(
            'Search every equation with symbol definitions, SI units, applicable conditions, and direct links to its interactive simulation.',
            'প্রতিটি সূত্রের প্রতীক পরিচিতি, SI একক, ব্যবহারের শর্ত ও সংশ্লিষ্ট সিমুলেশনের সরাসরি লিংক।'
          )}
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={bi('Search formula name or symbol…', 'সূত্র বা প্রতীক খুঁজুন…')}
            aria-label="Search formulas"
            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-xs text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterFilter}
            onChange={(e) => setChapterFilter(e.target.value)}
            aria-label="Filter by chapter"
            className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">{bi('All Chapters', 'সকল অধ্যায়')}</option>
            {CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {t(ch.title)}
              </option>
            ))}
          </select>

          <div className="flex rounded-lg bg-slate-200/70 p-1 dark:bg-slate-900">
            {(
              [
                { id: 'all', label: bi('All', 'সব') },
                { id: 'blueprint', label: bi('Blueprint', 'মূল সূত্রপত্র') },
                { id: 'recommended', label: bi('Recommended', 'সুপারিশকৃত') },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSourceFilter(s.id)}
                className={`min-h-[34px] rounded-md px-2.5 text-xs font-medium ${
                  sourceFilter === s.id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {filtered.map((f) => {
          const sim = getSimulationById(f.simulationId);
          return (
            <div
              key={f.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111A2E] flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{f.chapterId}</span>
                  <span>
                    {f.sourceTag === 'blueprint'
                      ? bi('Blueprint Formula', 'মূল সূত্রপত্র')
                      : bi('Recommended Addition (§5)', 'সুপারিশকৃত সংযোজন')}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900 dark:text-white">{t(f.name)}</h2>

                <div className="rounded-xl bg-slate-100 px-3.5 py-2.5 font-mono text-sm font-medium text-slate-900 dark:bg-slate-950 dark:text-sky-200 overflow-x-auto">
                  {f.expression}
                </div>

                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(f.meaning)}
                </p>

                <div className="space-y-1 text-xs">
                  {f.variables.map((v, i) => (
                    <div key={i} className="flex items-baseline gap-2 text-slate-600 dark:text-slate-300">
                      <span className="font-mono font-semibold text-slate-900 dark:text-white">
                        {v.symbol}
                      </span>
                      <span>— {t(v.name)}</span>
                      <span className="font-mono text-[11px] text-slate-400">({v.unit})</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-amber-800 dark:text-amber-300">
                  {bi('Applies when: ', 'ব্যবহারের শর্ত: ')}
                  {t(f.conditions)}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                <Link
                  to={`/lab/${f.simulationId}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400"
                >
                  {bi('Open Simulation: ', 'সিমুলেশন খুলুন: ')} {t(sim.title)}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

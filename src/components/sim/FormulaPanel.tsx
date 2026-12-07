import React from 'react';
import { useApp } from '../../context/AppContext';
import { FORMULAS } from '../../data/curriculumFormulas';
import type { SimulationId } from '../../types/physics';

interface FormulaPanelProps {
  simulationId: SimulationId;
  substitutions: Array<{ label: string; expression: string; result: string }>;
}

export const FormulaPanel: React.FC<FormulaPanelProps> = ({ simulationId, substitutions }) => {
  const { t, bi } = useApp();
  const simFormulas = FORMULAS.filter((f) => f.simulationId === simulationId);

  return (
    <div className="space-y-4">
      {substitutions.length > 0 && (
        <div className="rounded-xl border border-sky-200 bg-sky-50/60 p-3.5 dark:border-sky-900/60 dark:bg-sky-950/30">
          <div className="text-xs font-semibold text-sky-900 dark:text-sky-200">
            {bi('Live Formula Substitution', 'তাৎক্ষণিক সূত্রে মান বসানো')}
          </div>
          <div className="mt-2 space-y-2">
            {substitutions.map((sub, i) => (
              <div
                key={i}
                className="rounded-lg border border-sky-200/70 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900/80"
              >
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {sub.label}
                </div>
                <div className="mt-0.5 font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200 break-words">
                  {sub.expression} = <span className="font-semibold text-sky-700 dark:text-sky-300">{sub.result}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {simFormulas.map((f) => (
          <div
            key={f.id}
            className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/50"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                {t(f.name)}
              </span>
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {f.sourceTag === 'blueprint'
                  ? bi('Blueprint', 'মূল সূত্রপত্র')
                  : bi('Recommended', 'সুপারিশকৃত')}
              </span>
            </div>
            <div className="mt-1.5 rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-slate-900 dark:bg-slate-950 dark:text-sky-200 overflow-x-auto">
              {f.expression}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {t(f.meaning)}
            </p>
            <p className="mt-1.5 text-[11px] text-amber-700 dark:text-amber-300">
              {bi('Conditions: ', 'প্রযোজ্য শর্ত: ')}
              {t(f.conditions)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { QuizQuestion } from '../../types/physics';

interface QuizPanelProps {
  questions: QuizQuestion[];
}

export const QuizPanel: React.FC<QuizPanelProps> = ({ questions }) => {
  const { progress, recordQuizAnswer, t, bi, playClickTone } = useApp();

  return (
    <div className="space-y-4">
      {questions.map((q) => {
        const saved = progress.quizAnswers[q.id];
        return (
          <div
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {t(q.question)}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {q.options.map((opt, idx) => {
                const isSelected = saved?.selectedIndex === idx;
                const isCorrectOpt = idx === q.correctIndex;
                let btnStyle =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200';
                if (saved) {
                  if (isCorrectOpt) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-500/70 dark:bg-emerald-950/50 dark:text-emerald-200';
                  } else if (isSelected) {
                    btnStyle =
                      'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500/70 dark:bg-rose-950/50 dark:text-rose-200';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const ok = idx === q.correctIndex;
                      playClickTone(ok ? 660 : 320);
                      recordQuizAnswer(q.id, idx, ok);
                    }}
                    className={`min-h-[44px] rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${btnStyle}`}
                  >
                    {t(opt)}
                  </button>
                );
              })}
            </div>
            {saved && (
              <div
                className={`mt-3 flex items-start gap-2 rounded-lg p-3 text-xs ${
                  saved.correct
                    ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              >
                {saved.correct ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                )}
                <div className="space-y-1">
                  <div className="font-semibold">
                    {saved.correct
                      ? bi('Correct!', 'সঠিক উত্তর!')
                      : bi('Not quite — review the physics:', 'আবার ভেবে দেখো — ব্যাখ্যা:')}
                  </div>
                  <p className="leading-relaxed">{t(q.explanation)}</p>
                  {q.conditionNote && (
                    <p className="font-mono text-[11px] opacity-85">{t(q.conditionNote)}</p>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

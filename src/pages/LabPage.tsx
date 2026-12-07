import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SIMULATIONS, getSimulationById } from '../data/curriculumSimulations';
import { SimulationRenderer } from '../simulations/SimulationRegistry';
import type { SimulationId } from '../types/physics';

export const LabPage: React.FC = () => {
  const { simId } = useParams<{ simId?: string }>();
  const navigate = useNavigate();
  const { recordSimulationVisit, t, bi } = useApp();

  const meta = getSimulationById(simId || 'sim-01');

  useEffect(() => {
    recordSimulationVisit(meta.id, meta.chapterId);
  }, [meta.id, meta.chapterId, recordSimulationVisit]);

  return (
    <div className="space-y-4">
      {/* Clean Lab Module Selector Bar */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="sim-switcher" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          {bi('Select Simulation Module (17 Modules):', 'সিমুলেশন মডিউল নির্বাচন করুন (১৭টি):')}
        </label>
        <select
          id="sim-switcher"
          value={meta.id}
          onChange={(e) => navigate(`/lab/${e.target.value as SimulationId}`)}
          className="min-h-[42px] w-full sm:w-96 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          {SIMULATIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {String(s.number).padStart(2, '0')}. {t(s.title)}
            </option>
          ))}
        </select>
      </div>

      <SimulationRenderer id={meta.id} />
    </div>
  );
};

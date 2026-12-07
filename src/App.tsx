/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ChaptersPage } from './pages/ChaptersPage';
import { LabPage } from './pages/LabPage';
import { FormulasPage } from './pages/FormulasPage';
import { LearningCenterPage } from './pages/LearningCenterPage';
import { ProgressPage } from './pages/ProgressPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/chapters" element={<ChaptersPage />} />
            <Route path="/lab" element={<Navigate to="/lab/sim-01" replace />} />
            <Route path="/lab/:simId" element={<LabPage />} />
            <Route path="/formulas" element={<FormulasPage />} />
            <Route path="/learn" element={<LearningCenterPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </HashRouter>
    </AppProvider>
  );
}

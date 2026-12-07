import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  BilingualText,
  ChapterId,
  Language,
  SimulationId,
  ThemeMode,
  UserPreferences,
  UserProgress,
} from '../types/physics';

const PREFS_KEY = 'physics_lab_prefs_v1';
const PROGRESS_KEY = 'physics_lab_progress_v1';

const defaultPrefs: UserPreferences = {
  theme: 'dark',
  language: 'en',
  soundEnabled: false,
  beginnerHints: true,
};

const defaultProgress: UserProgress = {
  completedSimulations: [],
  bookmarkedSimulations: ['sim-01', 'sim-04', 'sim-10'],
  completedConcepts: [],
  recentSimulations: ['sim-01'],
  lastChapterId: 'thermodynamics',
  quizAnswers: {},
};

interface AppContextValue {
  prefs: UserPreferences;
  progress: UserProgress;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  setBeginnerHints: (enabled: boolean) => void;
  toggleBookmark: (simId: SimulationId) => void;
  toggleCompletedSimulation: (simId: SimulationId) => void;
  toggleCompletedConcept: (conceptId: string) => void;
  recordSimulationVisit: (simId: SimulationId, chapterId: ChapterId) => void;
  recordQuizAnswer: (questionId: string, selectedIndex: number, correct: boolean) => void;
  resetProgress: () => void;
  t: (text: BilingualText) => string;
  bi: (en: string, bn: string) => string;
  playClickTone: (freq?: number) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefs, setPrefs] = useState<UserPreferences>(() => loadJson(PREFS_KEY, defaultPrefs));
  const [progress, setProgress] = useState<UserProgress>(() => loadJson(PROGRESS_KEY, defaultProgress));

  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota errors
    }
    const root = document.documentElement;
    if (prefs.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', prefs.theme === 'dark' ? '#0B1220' : '#F8FAFC');
    }
  }, [prefs]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setPrefs((p) => ({ ...p, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setPrefs((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setLanguage = useCallback((language: Language) => {
    setPrefs((p) => ({ ...p, language }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setPrefs((p) => ({ ...p, language: p.language === 'en' ? 'bn' : 'en' }));
  }, []);

  const setSoundEnabled = useCallback((soundEnabled: boolean) => {
    setPrefs((p) => ({ ...p, soundEnabled }));
  }, []);

  const setBeginnerHints = useCallback((beginnerHints: boolean) => {
    setPrefs((p) => ({ ...p, beginnerHints }));
  }, []);

  const toggleBookmark = useCallback((simId: SimulationId) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedSimulations.includes(simId);
      return {
        ...prev,
        bookmarkedSimulations: exists
          ? prev.bookmarkedSimulations.filter((id) => id !== simId)
          : [simId, ...prev.bookmarkedSimulations],
      };
    });
  }, []);

  const toggleCompletedSimulation = useCallback((simId: SimulationId) => {
    setProgress((prev) => {
      const exists = prev.completedSimulations.includes(simId);
      return {
        ...prev,
        completedSimulations: exists
          ? prev.completedSimulations.filter((id) => id !== simId)
          : [...prev.completedSimulations, simId],
      };
    });
  }, []);

  const toggleCompletedConcept = useCallback((conceptId: string) => {
    setProgress((prev) => {
      const exists = prev.completedConcepts.includes(conceptId);
      return {
        ...prev,
        completedConcepts: exists
          ? prev.completedConcepts.filter((id) => id !== conceptId)
          : [...prev.completedConcepts, conceptId],
      };
    });
  }, []);

  const recordSimulationVisit = useCallback((simId: SimulationId, chapterId: ChapterId) => {
    setProgress((prev) => {
      const filtered = prev.recentSimulations.filter((id) => id !== simId);
      return {
        ...prev,
        lastChapterId: chapterId,
        recentSimulations: [simId, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const recordQuizAnswer = useCallback((questionId: string, selectedIndex: number, correct: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [questionId]: { selectedIndex, correct },
      },
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress({
      completedSimulations: [],
      bookmarkedSimulations: [],
      completedConcepts: [],
      recentSimulations: [],
      lastChapterId: null,
      quizAnswers: {},
    });
  }, []);

  const t = useCallback(
    (text: BilingualText) => (prefs.language === 'bn' ? text.bn : text.en),
    [prefs.language]
  );

  const bi = useCallback(
    (en: string, bn: string) => (prefs.language === 'bn' ? bn : en),
    [prefs.language]
  );

  const playClickTone = useCallback(
    (freq = 540) => {
      if (!prefs.soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.09);
      } catch {
        // ignore audio errors
      }
    },
    [prefs.soundEnabled]
  );

  return (
    <AppContext.Provider
      value={{
        prefs,
        progress,
        setTheme,
        toggleTheme,
        setLanguage,
        toggleLanguage,
        setSoundEnabled,
        setBeginnerHints,
        toggleBookmark,
        toggleCompletedSimulation,
        toggleCompletedConcept,
        recordSimulationVisit,
        recordQuizAnswer,
        resetProgress,
        t,
        bi,
        playClickTone,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

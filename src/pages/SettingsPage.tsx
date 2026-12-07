import React, { useState } from 'react';
import { Globe, HelpCircle, Moon, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PWAInstallButton } from '../components/pwa/PWAComponents';

export const SettingsPage: React.FC = () => {
  const {
    prefs,
    setTheme,
    setLanguage,
    setSoundEnabled,
    setBeginnerHints,
    resetProgress,
    bi,
  } = useApp();

  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
          {bi('Preferences & App Installation', 'পছন্দসমূহ ও অ্যাপ সেটআপ')}
        </p>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {bi('Settings', 'সেটিংস')}
        </h1>
      </div>

      <div className="space-y-4">
        {/* Language */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-start gap-3">
            <Globe className="mt-0.5 h-5 w-5 text-sky-600 dark:text-sky-400" />
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {bi('Interface Language', 'ভাষা নির্বাচন')}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {bi('Switch instantly between English and Bengali across all labs.', 'সকল ল্যাব ও সূত্রে ইংরেজি এবং বাংলা ভাষার মধ্যে পরিবর্তন করুন।')}
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-h-[40px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.language === 'en'
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              className={`min-h-[40px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.language === 'bn'
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Theme */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-start gap-3">
            {prefs.theme === 'dark' ? (
              <Moon className="mt-0.5 h-5 w-5 text-sky-400" />
            ) : (
              <Sun className="mt-0.5 h-5 w-5 text-amber-500" />
            )}
            <div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {bi('Appearance Theme', 'থিম মোড')}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {bi('Deep dark lab backdrop or crisp daylight mode.', 'ডার্ক ল্যাব থিম অথবা লাইট মোড নির্বাচন করুন।')}
              </p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`min-h-[40px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.theme === 'dark'
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {bi('Dark', 'ডার্ক')}
            </button>
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`min-h-[40px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.theme === 'light'
                  ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {bi('Light', 'লাইট')}
            </button>
          </div>
        </div>

        {/* Sound & Beginner Hints */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4 dark:border-slate-800 dark:bg-[#111A2E]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              {prefs.soundEnabled ? (
                <Volume2 className="mt-0.5 h-5 w-5 text-emerald-500" />
              ) : (
                <VolumeX className="mt-0.5 h-5 w-5 text-slate-400" />
              )}
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {bi('Interactive Audio Feedback', 'ইন্টার‌্যাক্টিভ সাউন্ড ফিডব্যাক')}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {bi('Subtle tone feedback on quiz checks and lab controls.', 'কুইজ ও কন্ট্রোল ব্যবহারে মৃদু অডিও সংকেত।')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSoundEnabled(!prefs.soundEnabled)}
              className={`min-h-[38px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.soundEnabled
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {prefs.soundEnabled ? bi('Enabled', 'চালু') : bi('Muted', 'বন্ধ')}
            </button>
          </div>

          <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-4 dark:border-slate-800">
            <div className="flex items-start gap-3">
              <HelpCircle className="mt-0.5 h-5 w-5 text-amber-500" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {bi('Beginner Guide Hints', 'শিক্ষানবিশ নির্দেশিকা')}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {bi('Show 8-step learning workflow and variable intuition notes.', 'প্রতিটি সিমুলেশনে ৮-ধাপের শেখার গাইড প্রদর্শন করুন।')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBeginnerHints(!prefs.beginnerHints)}
              className={`min-h-[38px] rounded-lg border px-4 text-xs font-semibold ${
                prefs.beginnerHints
                  ? 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300'
                  : 'border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300'
              }`}
            >
              {prefs.beginnerHints ? bi('Shown', 'চালু') : bi('Hidden', 'বন্ধ')}
            </button>
          </div>
        </div>

        {/* PWA Offline App */}
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#111A2E]">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {bi('Offline PWA App Support', 'অফলাইন PWA অ্যাপ সুবিধা')}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {bi('Install PHYSICS LAB on your phone or desktop to run all 17 simulations offline.', 'ইন্টারনেট ছাড়াই ১৭টি সিমুলেশন চালাতে অ্যাপটি ইনস্টল করুন।')}
            </p>
          </div>
          <PWAInstallButton />
        </div>

        {/* Reset Progress */}
        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5 dark:border-rose-900/50 dark:bg-rose-950/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold text-rose-900 dark:text-rose-200">
                {bi('Reset Learning Progress', 'শেখার অগ্রগতি রিসেট করুন')}
              </div>
              <p className="text-xs text-rose-700 dark:text-rose-300/80">
                {bi('Clears completed modules, bookmarks, and saved quiz answers.', 'সম্পন্ন মডিউল, বুকমার্ক ও কুইজের উত্তর মুছে ফেলবে।')}
              </p>
            </div>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(true);
                  setResetDone(false);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-4 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-700 dark:bg-slate-900 dark:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {bi('Reset Data', 'ডাটা রিসেট')}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                    setResetDone(true);
                  }}
                  className="min-h-[40px] rounded-lg bg-rose-600 px-3.5 text-xs font-semibold text-white hover:bg-rose-700"
                >
                  {bi('Confirm Reset', 'নিশ্চিত করুন')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {bi('Cancel', 'বাতিল')}
                </button>
              </div>
            )}
          </div>
          {resetDone && (
            <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {bi('Progress data has been cleared.', 'অগ্রগতির ডাটা সফলভাবে রিসেট করা হয়েছে।')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

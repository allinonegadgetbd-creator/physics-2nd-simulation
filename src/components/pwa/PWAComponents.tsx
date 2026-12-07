import React, { useState } from 'react';
import { Download, WifiOff } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { usePWAInstall } from '../../hooks/usePWAInstall';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { bi } = useApp();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 whitespace-nowrap"
      >
        <Download className="h-3.5 w-3.5" />
        {compact ? bi('Install', 'ইনস্টল') : bi('Install App', 'অ্যাপ ইনস্টল করুন')}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" />
          {bi('Install on iOS', 'iOS ইনস্টল')}
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {bi('Install on iPhone / iPad', 'iPhone / iPad-এ ইনস্টল করুন')}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {bi(
                  '1. Tap the Share button in Safari toolbar. 2. Scroll down and tap Add to Home Screen.',
                  '১. Safari টুলবারের Share বাটনে ট্যাপ করুন। ২. নিচে স্ক্রল করে Add to Home Screen চাপুন।'
                )}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[42px] rounded-lg bg-slate-900 text-xs font-semibold text-white dark:bg-sky-500 dark:text-slate-950"
              >
                {bi('Close', 'বন্ধ করুন')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const { bi } = useApp();
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 flex items-center gap-2 rounded-lg bg-amber-600 px-3 py-2 text-xs font-medium text-white shadow-lg lg:bottom-4">
      <WifiOff className="h-3.5 w-3.5" />
      <span>{bi('Offline Mode — Simulations work locally', 'অফলাইন মোড — সব সিমুলেশন সচল আছে')}</span>
    </div>
  );
};

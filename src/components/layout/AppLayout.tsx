import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Atom,
  BookOpen,
  Compass,
  FlaskConical,
  Home,
  Settings,
  Sigma,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { OfflineIndicator } from '../pwa/PWAComponents';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { bi, progress } = useApp();
  const location = useLocation();
  const labTarget = `/lab/${progress.recentSimulations[0] || 'sim-01'}`;

  const desktopNav = [
    { to: '/', label: bi('Dashboard', 'ড্যাশবোর্ড') },
    { to: '/chapters', label: bi('Chapters', 'অধ্যায়') },
    { to: '/formulas', label: bi('Formulas', 'সূত্রাবলি') },
    { to: '/learn', label: bi('Learning', 'শিক্ষা কেন্দ্র') },
    { to: '/settings', label: bi('Settings', 'সেটিংস') },
  ];

  const mobileTabs = [
    { to: '/', label: bi('Home', 'হোম'), icon: Home },
    { to: '/chapters', label: bi('Chapters', 'অধ্যায়'), icon: Compass },
    { to: labTarget, label: bi('Lab', 'ল্যাব'), icon: FlaskConical, matchPrefix: '/lab' },
    { to: '/formulas', label: bi('Formulas', 'সূত্র'), icon: Sigma },
    { to: '/learn', label: bi('Learn', 'শিখুন'), icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1220] dark:text-slate-100">
      {/* Desktop 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1220]/95">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-16">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            PHYSICS LAB
          </Link>

          {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {desktopNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-1 transition-colors whitespace-nowrap shrink-0 hover:text-slate-900 dark:hover:text-white ${
                    isActive
                      ? 'text-sky-700 underline underline-offset-8 decoration-2 dark:text-sky-400'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA (Desktop) / Compact Settings Link (Mobile) */}
          <div className="flex items-center shrink-0">
            <Link
              to={labTarget}
              className="hidden md:inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <Atom className="h-4 w-4" />
              {bi('Open Lab', 'ল্যাব খুলুন')}
            </Link>

            <Link
              to="/settings"
              aria-label={bi('Settings', 'সেটিংস')}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Settings className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 pb-24 sm:px-6 md:pb-10">
        {children}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white/60 py-5 dark:border-slate-800 dark:bg-[#0B1220]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 text-xs text-slate-500 dark:text-slate-400">
          <span>PHYSICS LAB — {bi('Explore Physics. Experiment. Understand.', 'পদার্থবিজ্ঞান অন্বেষণ ও পরীক্ষাগার')}</span>
          <div className="flex items-center gap-5">
            <Link to="/progress" className="hover:text-slate-900 dark:hover:text-white">
              {bi('Progress & Bookmarks', 'অগ্রগতি ও বুকমার্ক')}
            </Link>
            <Link to="/settings" className="hover:text-slate-900 dark:hover:text-white">
              {bi('Preferences', 'সেটিংস')}
            </Link>
          </div>
        </div>
      </footer>

      {/* Mobile Native Bottom Tab Bar (56px + safe-area, well within 15% cap) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden dark:border-slate-800 dark:bg-[#0B1220]/95"
      >
        <div className="grid grid-cols-5 items-center h-14">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.matchPrefix
              ? location.pathname.startsWith(tab.matchPrefix)
              : location.pathname === tab.to;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                  active
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="truncate max-w-[64px]">{tab.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <OfflineIndicator />
    </div>
  );
};

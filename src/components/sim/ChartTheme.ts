import { useApp } from '../../context/AppContext';

export function useChartColors() {
  const { prefs } = useApp();
  const dark = prefs.theme === 'dark';
  return {
    grid: dark ? '#1E293B' : '#E2E8F0',
    axis: dark ? '#94A3B8' : '#64748B',
    tooltipBg: dark ? '#0F172A' : '#FFFFFF',
    tooltipBorder: dark ? '#334155' : '#CBD5E1',
    text: dark ? '#F8FAFC' : '#0F172A',
    primary: dark ? '#38BDF8' : '#0284C7',
    secondary: dark ? '#FBBF24' : '#D97706',
    tertiary: dark ? '#34D399' : '#059669',
    danger: dark ? '#F87171' : '#DC2626',
  };
}

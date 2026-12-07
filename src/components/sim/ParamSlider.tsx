import React from 'react';

interface ParamSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (val: number) => void;
  disabled?: boolean;
}

export const ParamSlider: React.FC<ParamSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  disabled = false,
}) => {
  const handleNumericChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const parsed = parseFloat(e.target.value);
    if (!Number.isNaN(parsed)) {
      onChange(Math.min(max, Math.max(min, parsed)));
    }
  };

  return (
    <div className={`space-y-1 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
          {label}
        </label>
        <div className="flex items-center gap-1 shrink-0">
          <input
            type="number"
            value={Number.isFinite(value) ? Number(value.toFixed(3)) : min}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            aria-label={`${label} numeric input`}
            onChange={handleNumericChange}
            className="w-20 rounded-md border border-slate-300 bg-white px-2 py-1 text-right font-mono text-xs tabular-nums text-slate-900 focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-sky-400"
          />
          {unit && (
            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 min-w-[26px]">
              {unit}
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        className="lab-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => onChange(parseFloat(e.target.value))}
      />
    </div>
  );
};

'use client';

import React from 'react';

interface NumberOfChartsSelectorProps {
  selected: number | null;
  onSelect: (count: number) => void;
}

const options = [
  { count: 1, label: '1 Chart', description: 'Generate a single chart (Rashi or Navamsha)' },
  { count: 2, label: '2 Charts', description: 'Generate both Rashi and Navamsha charts' },
];

export default function NumberOfChartsSelector({ selected, onSelect }: NumberOfChartsSelectorProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-center text-slate-900 dark:text-slate-100">
        How many charts do you want to generate?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((option) => (
          <button
            key={option.count}
            onClick={() => onSelect(option.count)}
            className={`flex flex-col items-start p-6 rounded-xl border-2 transition-all duration-200 text-left ${
              selected === option.count
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-md'
                : 'border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
              {option.label}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              {option.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

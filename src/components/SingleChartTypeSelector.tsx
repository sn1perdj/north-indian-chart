'use client';

import React from 'react';
import { SingleChartType } from '@/lib/types';

interface SingleChartTypeSelectorProps {
  selected: SingleChartType | null;
  onSelect: (type: SingleChartType) => void;
}

const options: { id: SingleChartType; label: string; description: string }[] = [
  {
    id: 'rashi',
    label: 'Rashi Chart (D-1)',
    description: 'Main birth chart showing planetary positions by sign',
  },
  {
    id: 'navamsha',
    label: 'Navamsha Chart (D-9)',
    description: 'Divisional chart used for marriage and destiny analysis',
  },
];

export default function SingleChartTypeSelector({ selected, onSelect }: SingleChartTypeSelectorProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-center text-slate-900 dark:text-slate-100">
        Which chart do you want to generate?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((option) => (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            className={`flex flex-col items-start p-6 rounded-xl border-2 transition-all duration-200 text-left ${
              selected === option.id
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

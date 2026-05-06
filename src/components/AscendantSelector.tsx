'use client';

import React from 'react';
import { ZODIAC_SIGNS } from '@/lib/data';

interface AscendantSelectorProps {
  selected: string | null;
  onSelect: (id: string) => void;
  title?: string;
}

export default function AscendantSelector({ selected, onSelect, title = 'Select Ascendant' }: AscendantSelectorProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-center text-slate-900 dark:text-slate-100">
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {ZODIAC_SIGNS.map((sign) => (
          <button
            key={sign.id}
            onClick={() => onSelect(sign.id)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 ${
              selected === sign.id
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/20 shadow-md scale-105'
                : 'border-slate-200 dark:border-slate-700 hover:border-amber-300 dark:hover:border-amber-700 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {sign.number}. {sign.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

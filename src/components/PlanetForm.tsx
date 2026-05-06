'use client';

import React from 'react';
import { ZODIAC_SIGNS, PLANETS } from '@/lib/data';
import { PlanetPlacement } from '@/lib/types';

interface PlanetFormProps {
  title: string;
  placements: PlanetPlacement;
  onChange: (placements: PlanetPlacement) => void;
}

export default function PlanetForm({ title, placements, onChange }: PlanetFormProps) {
  const assignedPlanets = new Set(Object.keys(placements));

  const togglePlanet = (planetId: string, signId: string) => {
    const newPlacements = { ...placements };
    if (newPlacements[planetId] === signId) {
      delete newPlacements[planetId];
    } else {
      newPlacements[planetId] = signId;
    }
    onChange(newPlacements);
  };

  const unassignedPlanets = PLANETS.filter((p) => !assignedPlanets.has(p.id));

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-serif font-bold text-amber-700 dark:text-amber-400">
        {title}
      </h3>

      {unassignedPlanets.length > 0 && (
        <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
          <span className="text-sm font-medium text-amber-800 dark:text-amber-300">
            Remaining planets to place:
          </span>
          <div className="flex flex-wrap gap-2 mt-1">
            {unassignedPlanets.map((planet) => (
              <span
                key={planet.id}
                className="text-xs px-2 py-0.5 bg-white dark:bg-slate-800 rounded border border-amber-200 dark:border-amber-700 text-amber-700 dark:text-amber-400 font-medium"
              >
                {planet.abbreviation}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2">
        {ZODIAC_SIGNS.map((sign) => {
          const planetsInThisSign = PLANETS.filter((p) => placements[p.id] === sign.id);
          const availablePlanets = PLANETS.filter((p) => !assignedPlanets.has(p.id));

          if (planetsInThisSign.length === 0 && availablePlanets.length === 0) {
            return null;
          }

          return (
            <div
              key={sign.id}
              className={`p-3 rounded-lg border transition-colors ${
                planetsInThisSign.length > 0
                  ? 'bg-amber-50/50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 w-24 shrink-0">
                  {sign.number}. {sign.name}
                </span>

                <div className="flex flex-wrap gap-2">
                  {planetsInThisSign.map((planet) => (
                    <label
                      key={planet.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-100 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700 cursor-pointer hover:bg-amber-200 dark:hover:bg-amber-900/50 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked
                        onChange={() => togglePlanet(planet.id, sign.id)}
                        className="w-4 h-4 rounded border-amber-500 text-amber-600 focus:ring-amber-500 cursor-pointer"
                      />
                      <span className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                        {planet.abbreviation}
                      </span>
                    </label>
                  ))}

                  {availablePlanets.map((planet) => (
                    <label
                      key={planet.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={false}
                        onChange={() => togglePlanet(planet.id, sign.id)}
                        className="w-4 h-4 rounded border-slate-400 text-amber-600 focus:ring-amber-500 cursor-pointer"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        {planet.abbreviation}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

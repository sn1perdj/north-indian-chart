'use client';

import React from 'react';
import { PLANETS } from '@/lib/data';
import { HoroscopeData } from '@/lib/types';
import { getSignNumberByHouse, getPlanetsByHouse } from '@/lib/utils';

interface NorthIndianChartProps {
  data: HoroscopeData;
  chartTitle: string;
}

const HOUSE_POLYGONS: Record<number, string> = {
  1: '200,0 300,100 200,200 100,100',
  2: '0,0 200,0 100,100',
  3: '0,0 100,100 0,200',
  4: '0,200 100,100 200,200 100,300',
  5: '0,200 100,300 0,400',
  6: '0,400 100,300 200,400',
  7: '200,400 100,300 200,200 300,300',
  8: '200,400 300,300 400,400',
  9: '300,300 400,400 400,200',
  10: '400,200 300,300 200,200 300,100',
  11: '400,0 300,100 400,200',
  12: '200,0 400,0 300,100',
};

const HOUSE_CENTROIDS: Record<number, { x: number; y: number }> = {
  1: { x: 200, y: 100 },
  2: { x: 100, y: 33.3 },
  3: { x: 33.3, y: 100 },
  4: { x: 100, y: 200 },
  5: { x: 33.3, y: 300 },
  6: { x: 100, y: 366.6 },
  7: { x: 200, y: 300 },
  8: { x: 300, y: 366.6 },
  9: { x: 366.6, y: 300 },
  10: { x: 300, y: 200 },
  11: { x: 366.6, y: 100 },
  12: { x: 300, y: 33.3 },
};

export default function NorthIndianChart({ data, chartTitle }: NorthIndianChartProps) {
  const isNavamsha = chartTitle.toLowerCase().includes('navamsha');

  let placements: Record<string, string>;
  let ascendant: string;

  if (data.numberOfCharts === 1) {
    placements = data.singleChartType === 'navamsha' 
      ? data.navamshaPlacements! 
      : data.rashiPlacements;
    ascendant = data.rashiAscendant;
  } else {
    placements = isNavamsha ? data.navamshaPlacements! : data.rashiPlacements;
    ascendant = isNavamsha ? data.navamshaAscendant! : data.rashiAscendant;
  }

  const signNumbersByHouse = getSignNumberByHouse(ascendant);
  const planetsByHouse = getPlanetsByHouse(placements, ascendant);

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <h3 className="text-xl font-serif font-bold mb-4 text-amber-600 dark:text-amber-400">
        {chartTitle}
      </h3>
      <div className="relative w-full aspect-square bg-white dark:bg-slate-900 border-2 border-amber-700 dark:border-amber-600 rounded-sm shadow-lg">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          {Object.entries(HOUSE_POLYGONS).map(([houseNum, points]) => (
            <polygon
              key={houseNum}
              points={points}
              fill="none"
              stroke="#b45309"
              strokeWidth="1.5"
              className="dark:stroke-amber-600"
            />
          ))}

          {Array.from({ length: 12 }, (_, i) => i + 1).map((houseNum) => {
            const signNumber = signNumbersByHouse[houseNum];
            const housePlanets = planetsByHouse[houseNum];
            const centroid = HOUSE_CENTROIDS[houseNum];

            const planetStackHeight = housePlanets.length * 14;
            const signYOffset = housePlanets.length > 0 ? -(planetStackHeight / 2 + 10) : 0;

            return (
              <g key={houseNum}>
                <text
                  x={centroid.x}
                  y={centroid.y + signYOffset}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className={`font-bold fill-amber-800 dark:fill-amber-300 ${
                    houseNum % 3 === 1 ? 'text-[16px]' : 'text-[12px]'
                  }`}
                >
                  {signNumber}
                </text>

                {houseNum === 1 && (
                  <text
                    x={200}
                    y={30}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-[10px] font-bold fill-amber-600 dark:fill-amber-400 uppercase tracking-widest"
                  >
                    Asc
                  </text>
                )}

                {housePlanets.map((planetId, idx) => {
                  const planet = PLANETS.find((p) => p.id === planetId);
                  return (
                    <text
                      key={planetId}
                      x={centroid.x}
                      y={centroid.y + 10 + (idx * 14) - (planetStackHeight / 2) + 7}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-[17px] font-semibold fill-slate-800 dark:fill-slate-200"
                    >
                      {planet?.abbreviation}
                    </text>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

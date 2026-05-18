'use client';

import React, { useMemo, useRef, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import AscendantSelector from './AscendantSelector';
import NumberOfChartsSelector from './NumberOfChartsSelector';
import NorthIndianChart from './NorthIndianChart';
import DownloadButton from './DownloadButton';
import { PLANETS } from '@/lib/data';
import { ChartEntry, ChartFlow } from '@/lib/types';
import { getSignsByHouse } from '@/lib/utils';

type Step = 0 | 1 | 2;

const createChart = (kind: ChartEntry['kind'], title: string): ChartEntry => ({
  kind,
  title,
  ascendant: null,
  placements: {},
  notes: '',
});

const createCharts = (flow: ChartFlow): ChartEntry[] =>
  flow === 'single'
    ? [createChart('rashi', 'Rashi Chart (D-1)')]
    : [createChart('rashi', 'Rashi Chart (D-1)'), createChart('divisional', 'Divisional Chart')];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState<Step>(0);
  const [flow, setFlow] = useState<ChartFlow | null>(null);
  const [charts, setCharts] = useState<ChartEntry[]>([]);
  const [activeHouseByChart, setActiveHouseByChart] = useState<Record<string, number | null>>({});

  const exportRef = useRef<HTMLDivElement>(null);

  const isDualFlow = flow === 'dual';
  const ascendantsComplete = charts.length > 0 && charts.every((chart) => chart.ascendant);

  const stepLabels = useMemo(
    () => ['Chart Flow', 'Ascendant', 'Build Charts'],
    []
  );

  const handleFlowSelect = (nextFlow: ChartFlow) => {
    setFlow(nextFlow);
    setCharts(createCharts(nextFlow));
    setActiveHouseByChart({});
    setCurrentStep(1);
  };

  const updateChart = (kind: ChartEntry['kind'], updater: (chart: ChartEntry) => ChartEntry) => {
    setCharts((prev) => prev.map((chart) => (chart.kind === kind ? updater(chart) : chart)));
  };

  const handleAscendantSelect = (kind: ChartEntry['kind'], ascendant: string) => {
    const nextCharts = charts.map((chart) =>
      chart.kind === kind ? { ...chart, ascendant } : chart
    );

    setCharts(nextCharts);

    const allSelected = nextCharts.every((chart) => chart.ascendant);
    if ((!isDualFlow && kind === 'rashi') || allSelected) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    if (currentStep === 0) return;
    if (currentStep === 2) {
      setCurrentStep(1);
      return;
    }
    setCurrentStep(0);
  };

  const handleResetAll = () => {
    setCurrentStep(0);
    setFlow(null);
    setCharts([]);
    setActiveHouseByChart({});
  };

  const handleClearChart = (kind: ChartEntry['kind']) => {
    updateChart(kind, (chart) => ({ ...chart, placements: {} }));
    setActiveHouseByChart((prev) => ({ ...prev, [kind]: null }));
  };

  const handleNotesChange = (kind: ChartEntry['kind'], notes: string) => {
    updateChart(kind, (chart) => ({ ...chart, notes }));
  };

  const handleHouseSelect = (kind: ChartEntry['kind'], house: number) => {
    setActiveHouseByChart((prev) => ({
      ...prev,
      [kind]: prev[kind] === house ? null : house,
    }));
  };

  const handlePlanetToggle = (kind: ChartEntry['kind'], house: number, planetId: string) => {
    const targetChart = charts.find((chart) => chart.kind === kind);
    if (!targetChart?.ascendant) return;

    const signsByHouse = getSignsByHouse(targetChart.ascendant);
    const targetSign = signsByHouse[house];

    updateChart(kind, (chart) => {
      const nextPlacements = { ...chart.placements };
      if (nextPlacements[planetId] === targetSign) {
        delete nextPlacements[planetId];
      } else {
        nextPlacements[planetId] = targetSign;
      }

      return { ...chart, placements: nextPlacements };
    });
  };

  const renderPlanetPicker = (chart: ChartEntry) => {
    const activeHouse = activeHouseByChart[chart.kind];
    if (!chart.ascendant || !activeHouse) return null;

    const signsByHouse = getSignsByHouse(chart.ascendant);
    const targetSign = signsByHouse[activeHouse];

    const selectedPlanets = PLANETS.filter((planet) => chart.placements[planet.id] === targetSign);
    const remainingPlanets = PLANETS.filter((planet) => !chart.placements[planet.id]);
    const visiblePlanets = [...selectedPlanets, ...remainingPlanets];

    return (
      <div className="absolute left-1/2 top-20 sm:top-24 z-30 w-[min(22rem,calc(100%-1rem))] -translate-x-1/2 rounded-xl border border-amber-300 dark:border-amber-700 bg-white/95 dark:bg-slate-900/95 p-3 sm:p-4 shadow-2xl shadow-slate-950/25 ring-1 ring-white/50 backdrop-blur">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h4 className="text-sm font-bold text-amber-900 dark:text-amber-300">
            House {activeHouse}
          </h4>
          <button
            type="button"
            onClick={() => handleHouseSelect(chart.kind, activeHouse)}
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-300 hover:border-red-300 hover:text-red-600 transition-colors"
            aria-label="Close planet selector"
          >
            <X size={14} />
          </button>
        </div>

        {visiblePlanets.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            All planets are already placed.
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {visiblePlanets.map((planet) => {
              const checked = chart.placements[planet.id] === targetSign;
              return (
                <label
                  key={planet.id}
                  title={planet.name}
                  className={`inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-lg border cursor-pointer transition-colors ${
                    checked
                      ? 'border-amber-500 bg-amber-100 dark:bg-amber-900/40'
                      : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handlePlanetToggle(chart.kind, activeHouse, planet.id)}
                    className="w-4 h-4 rounded border-slate-400 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {planet.abbreviation}
                  </span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const renderStepContent = () => {
    if (currentStep === 0) {
      return <NumberOfChartsSelector selected={flow} onSelect={handleFlowSelect} />;
    }

    if (currentStep === 1) {
      return (
        <div className="space-y-8">
          <AscendantSelector
            selected={charts.find((chart) => chart.kind === 'rashi')?.ascendant ?? null}
            onSelect={(value) => handleAscendantSelect('rashi', value)}
            title="Select Rashi Chart Ascendant"
          />

          {isDualFlow && (
            <div className="pt-8 border-t border-slate-200 dark:border-slate-700">
              <AscendantSelector
                selected={charts.find((chart) => chart.kind === 'divisional')?.ascendant ?? null}
                onSelect={(value) => handleAscendantSelect('divisional', value)}
                title="Select Divisional Chart Ascendant"
              />
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100">
              Build Your Charts
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any house to place planets, add notes, and download when ready.
            </p>
          </div>
          <button
            onClick={handleResetAll}
            className="flex items-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
          >
            <RotateCcw size={18} />
            Reset All
          </button>
        </div>

        <div ref={exportRef} className="grid grid-cols-1 xl:grid-cols-2 gap-5 sm:gap-8 bg-slate-50 dark:bg-slate-900/50 p-0 sm:p-6 rounded-xl sm:rounded-2xl">
          {charts.map((chart) => (
            <section
              key={chart.kind}
              className="relative rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 sm:p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                    {chart.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {chart.ascendant ? `Ascendant: ${chart.ascendant}` : 'Choose an ascendant'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleClearChart(chart.kind)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-300 hover:border-red-300 hover:text-red-600 transition-colors"
                  aria-label={`Clear ${chart.title}`}
                  title={`Clear ${chart.title}`}
                >
                  <X size={18} />
                </button>
              </div>

              {chart.ascendant && (
                <>
                  <NorthIndianChart
                    chartTitle={chart.title}
                    ascendant={chart.ascendant}
                    placements={chart.placements}
                    activeHouse={activeHouseByChart[chart.kind] ?? null}
                    onHouseClick={(house) => handleHouseSelect(chart.kind, house)}
                  />
                  {renderPlanetPicker(chart)}
                </>
              )}

              <div className="mt-5">
                <label className="block text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  Notes
                </label>
                <textarea
                  value={chart.notes}
                  onChange={(event) => handleNotesChange(chart.kind, event.target.value)}
                  rows={5}
                  placeholder={`Add notes for the ${chart.title.toLowerCase()}`}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-4 py-3 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>
            </section>
          ))}
        </div>

        <div className="flex justify-end">
          <DownloadButton targetRef={exportRef} filename="astrology-charts" />
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {stepLabels.map((step, idx) => (
            <div key={step} className="flex flex-col items-center flex-1 relative">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  idx <= currentStep
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                {idx + 1}
              </div>
              <span
                className={`mt-2 text-xs font-medium hidden sm:block ${
                  idx <= currentStep
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {step}
              </span>
              {idx < stepLabels.length - 1 && (
                <div
                  className={`absolute top-4 left-1/2 w-full h-0.5 -z-10 ${
                    idx < currentStep ? 'bg-amber-600' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl sm:rounded-2xl shadow-xl p-3 sm:p-8 border border-slate-200 dark:border-slate-700">
        {renderStepContent()}

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
              currentStep === 0
                ? 'opacity-0 cursor-default'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            Back
          </button>

          <div className="text-sm text-slate-500 dark:text-slate-400">
            {currentStep === 1 && !ascendantsComplete && 'Selecting ascendant will open the chart editor instantly.'}
          </div>
        </div>
      </div>
    </div>
  );
}

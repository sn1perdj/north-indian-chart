'use client';

import React, { useState, useRef } from 'react';
import AscendantSelector from './AscendantSelector';
import NumberOfChartsSelector from './NumberOfChartsSelector';
import SingleChartTypeSelector from './SingleChartTypeSelector';
import PlanetForm from './PlanetForm';
import NorthIndianChart from './NorthIndianChart';
import DownloadButton from './DownloadButton';
import { HoroscopeData, SingleChartType, PlanetPlacement } from '@/lib/types';
import { ChevronRight, ChevronLeft, RotateCcw } from 'lucide-react';

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [numberOfCharts, setNumberOfCharts] = useState<number | null>(null);
  const [singleChartType, setSingleChartType] = useState<SingleChartType | null>(null);
  const [rashiAscendant, setRashiAscendant] = useState<string | null>(null);
  const [navamshaAscendant, setNavamshaAscendant] = useState<string | null>(null);
  const [rashiPlacements, setRashiPlacements] = useState<PlanetPlacement>({});
  const [navamshaPlacements, setNavamshaPlacements] = useState<PlanetPlacement>({});

  const chartRef = useRef<HTMLDivElement>(null);

  const getSteps = () => {
    if (numberOfCharts === 1) {
      return ['Charts Count', 'Chart Type', 'Ascendant', 'Placements', 'Generated Charts'];
    }
    return ['Charts Count', 'Rashi Ascendant', 'Navamsha Ascendant', 'Placements', 'Generated Charts'];
  };

  const steps = getSteps();
  const maxSteps = steps.length;

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return numberOfCharts !== null;
      case 1:
        if (numberOfCharts === 1) return singleChartType !== null;
        return rashiAscendant !== null;
      case 2:
        if (numberOfCharts === 1) return rashiAscendant !== null;
        return navamshaAscendant !== null;
      case 3: {
        const rashiComplete = Object.keys(rashiPlacements).length === 9;
        if (numberOfCharts === 1 && singleChartType === 'navamsha') {
          return Object.keys(navamshaPlacements).length === 9;
        }
        if (numberOfCharts === 1 && singleChartType === 'rashi') {
          return rashiComplete;
        }
        const navamshaComplete = Object.keys(navamshaPlacements).length === 9;
        return rashiComplete && navamshaComplete;
      }
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (currentStep < maxSteps - 1 && canProceed()) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setNumberOfCharts(null);
    setSingleChartType(null);
    setRashiAscendant(null);
    setNavamshaAscendant(null);
    setRashiPlacements({});
    setNavamshaPlacements({});
  };

  const handleNumberOfChartsChange = (count: number) => {
    setNumberOfCharts(count);
    setSingleChartType(null);
    setRashiAscendant(null);
    setNavamshaAscendant(null);
    setRashiPlacements({});
    setNavamshaPlacements({});
  };

  const getHoroscopeData = (): HoroscopeData | null => {
    if (!numberOfCharts) return null;
    if (numberOfCharts === 1) {
      if (!singleChartType || !rashiAscendant) return null;
      return {
        numberOfCharts: 1,
        rashiAscendant,
        singleChartType,
        rashiPlacements: singleChartType === 'rashi' ? rashiPlacements : {},
        navamshaPlacements: singleChartType === 'navamsha' ? navamshaPlacements : {},
      };
    }
    if (!rashiAscendant || !navamshaAscendant) return null;
    return {
      numberOfCharts: 2,
      rashiAscendant,
      navamshaAscendant,
      rashiPlacements,
      navamshaPlacements,
    };
  };

  const horoscopeData = getHoroscopeData();

  const needsRashiPlacements = () => {
    if (numberOfCharts === 2) return true;
    if (numberOfCharts === 1 && singleChartType === 'rashi') return true;
    return false;
  };

  const needsNavamshaPlacements = () => {
    if (numberOfCharts === 2) return true;
    if (numberOfCharts === 1 && singleChartType === 'navamsha') return true;
    return false;
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <NumberOfChartsSelector
            selected={numberOfCharts}
            onSelect={handleNumberOfChartsChange}
          />
        );

      case 1:
        if (numberOfCharts === 1) {
          return (
            <SingleChartTypeSelector
              selected={singleChartType}
              onSelect={setSingleChartType}
            />
          );
        }
        return (
          <AscendantSelector
            selected={rashiAscendant}
            onSelect={setRashiAscendant}
            title="Select Rashi Chart Ascendant"
          />
        );

      case 2:
        if (numberOfCharts === 1) {
          return (
            <AscendantSelector
              selected={rashiAscendant}
              onSelect={setRashiAscendant}
              title={`Select ${singleChartType === 'rashi' ? 'Rashi' : 'Navamsha'} Chart Ascendant`}
            />
          );
        }
        return (
          <AscendantSelector
            selected={navamshaAscendant}
            onSelect={setNavamshaAscendant}
            title="Select Navamsha Chart Ascendant"
          />
        );

      case 3:
        return (
          <div className="space-y-8">
            <h2 className="text-2xl font-serif font-bold text-center text-slate-900 dark:text-slate-100">
              Enter Planet Placements
            </h2>

            {needsRashiPlacements() && (
              <PlanetForm
                title="Rashi Chart (D-1) Placements"
                placements={rashiPlacements}
                onChange={setRashiPlacements}
              />
            )}

            {needsNavamshaPlacements() && (
              <div className={needsRashiPlacements() ? 'pt-6 border-t border-slate-200 dark:border-slate-700' : ''}>
                <PlanetForm
                  title="Navamsha Chart (D-9) Placements"
                  placements={navamshaPlacements}
                  onChange={setNavamshaPlacements}
                />
              </div>
            )}

            {horoscopeData && (
              <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">
                  Live Preview
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {needsRashiPlacements() && Object.keys(rashiPlacements).length > 0 && (
                    <NorthIndianChart
                      data={horoscopeData}
                      chartTitle="Rashi Preview"
                    />
                  )}
                  {needsNavamshaPlacements() && Object.keys(navamshaPlacements).length > 0 && (
                    <NorthIndianChart
                      data={horoscopeData}
                      chartTitle="Navamsha Preview"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        );

      case 4:
        if (!horoscopeData) return null;
        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="text-2xl font-serif font-bold text-slate-900 dark:text-slate-100">
                Generated Charts
              </h2>
              <div className="flex items-center gap-3">
                <DownloadButton targetRef={chartRef} filename="astrology-chart" />
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  <RotateCcw size={18} />
                  Reset
                </button>
              </div>
            </div>

            <div
              ref={chartRef}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-slate-50 dark:bg-slate-900/50 p-4 sm:p-8 rounded-xl"
            >
              {needsRashiPlacements() && (
                <NorthIndianChart
                  data={horoscopeData}
                  chartTitle="Rashi Chart (D-1)"
                />
              )}
              {needsNavamshaPlacements() && (
                <NorthIndianChart
                  data={horoscopeData}
                  chartTitle="Navamsha Chart (D-9)"
                />
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {steps.map((step, idx) => (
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
              {idx < maxSteps - 1 && (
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

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
        {renderStepContent()}

        <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-colors ${
              currentStep === 0
                ? 'opacity-0 cursor-default'
                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <ChevronLeft size={18} />
            Back
          </button>

          {currentStep < maxSteps - 1 ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-colors ${
                canProceed()
                  ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
              }`}
            >
              Next
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              <RotateCcw size={18} />
              Generate New Chart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

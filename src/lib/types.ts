export type ZodiacSign = {
  id: string;
  name: string;
  index: number;
  number: number;
};

export type Planet = {
  id: string;
  name: string;
  abbreviation: string;
};

export type SingleChartType = 'rashi' | 'navamsha';

export type PlanetPlacement = Record<string, string>;

export type HoroscopeData = {
  numberOfCharts: number;
  rashiAscendant: string;
  navamshaAscendant?: string;
  singleChartType?: SingleChartType;
  rashiPlacements: PlanetPlacement;
  navamshaPlacements?: PlanetPlacement;
};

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

export type ChartFlow = 'single' | 'dual';

export type PlanetPlacement = Record<string, string>;

export type ChartKind = 'rashi' | 'divisional';

export type ChartEntry = {
  kind: ChartKind;
  title: string;
  ascendant: string | null;
  placements: PlanetPlacement;
  notes: string;
};

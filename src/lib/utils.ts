import { ZODIAC_SIGNS } from './data';
import { PlanetPlacement } from './types';

export function getHouseNumber(planetSignId: string, ascendantId: string): number {
  const signIndex = ZODIAC_SIGNS.findIndex((s) => s.id === planetSignId);
  const ascendantIndex = ZODIAC_SIGNS.findIndex((s) => s.id === ascendantId);
  if (signIndex === -1 || ascendantIndex === -1) return 1;
  return ((signIndex - ascendantIndex + 12) % 12) + 1;
}

export function getSignsByHouse(ascendantId: string): Record<number, string> {
  const ascendantIndex = ZODIAC_SIGNS.findIndex((s) => s.id === ascendantId);
  const mapping: Record<number, string> = {};
  for (let i = 1; i <= 12; i++) {
    const signIndex = (ascendantIndex + i - 1) % 12;
    mapping[i] = ZODIAC_SIGNS[signIndex].id;
  }
  return mapping;
}

export function getSignNumberByHouse(ascendantId: string): Record<number, number> {
  const ascendantIndex = ZODIAC_SIGNS.findIndex((s) => s.id === ascendantId);
  const mapping: Record<number, number> = {};
  for (let i = 1; i <= 12; i++) {
    const signIndex = (ascendantIndex + i - 1) % 12;
    mapping[i] = ZODIAC_SIGNS[signIndex].number;
  }
  return mapping;
}

export function getPlanetsByHouse(
  placements: PlanetPlacement,
  ascendantId: string
): Record<number, string[]> {
  const houses: Record<number, string[]> = {};
  for (let i = 1; i <= 12; i++) {
    houses[i] = [];
  }
  for (const [planetId, signId] of Object.entries(placements)) {
    const house = getHouseNumber(signId, ascendantId);
    houses[house].push(planetId);
  }
  return houses;
}

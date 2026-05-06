import { ZodiacSign, Planet } from './types';

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { id: 'aries', name: 'Aries', index: 0, number: 1 },
  { id: 'taurus', name: 'Taurus', index: 1, number: 2 },
  { id: 'gemini', name: 'Gemini', index: 2, number: 3 },
  { id: 'cancer', name: 'Cancer', index: 3, number: 4 },
  { id: 'leo', name: 'Leo', index: 4, number: 5 },
  { id: 'virgo', name: 'Virgo', index: 5, number: 6 },
  { id: 'libra', name: 'Libra', index: 6, number: 7 },
  { id: 'scorpio', name: 'Scorpio', index: 7, number: 8 },
  { id: 'sagittarius', name: 'Sagittarius', index: 8, number: 9 },
  { id: 'capricorn', name: 'Capricorn', index: 9, number: 10 },
  { id: 'aquarius', name: 'Aquarius', index: 10, number: 11 },
  { id: 'pisces', name: 'Pisces', index: 11, number: 12 },
];

export const PLANETS: Planet[] = [
  { id: 'sun', name: 'Sun', abbreviation: 'Su' },
  { id: 'moon', name: 'Moon', abbreviation: 'Mo' },
  { id: 'mars', name: 'Mars', abbreviation: 'Ma' },
  { id: 'mercury', name: 'Mercury', abbreviation: 'Me' },
  { id: 'jupiter', name: 'Jupiter', abbreviation: 'Ju' },
  { id: 'venus', name: 'Venus', abbreviation: 'Ve' },
  { id: 'saturn', name: 'Saturn', abbreviation: 'Sa' },
  { id: 'rahu', name: 'Rahu', abbreviation: 'Ra' },
  { id: 'ketu', name: 'Ketu', abbreviation: 'Ke' },
];

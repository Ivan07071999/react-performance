import type { Country } from '@/entities/country';
import { describe, expect, it } from 'vitest';
import { filterByYear } from './filter-by-year';

const countries: Country[] = [
  {
    name: 'Germany',
    data: [
      { year: 2019, population: 82_000_000 },
      { year: 2020, population: 83_000_000 },
    ],
  },
  {
    name: 'France',
    data: [{ year: 2019, population: 67_000_000 }],
  },
];

describe('filterByYear', () => {
  it('returns all countries when year is empty', () => {
    expect(filterByYear(countries, '')).toBe(countries);
    expect(filterByYear(countries, '   ')).toBe(countries);
  });

  it('keeps only selected year entries and drops empty countries', () => {
    const result = filterByYear(countries, '2020');

    expect(result).toEqual([
      {
        name: 'Germany',
        data: [{ year: 2020, population: 83_000_000 }],
      },
    ]);
  });
});
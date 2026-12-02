import type { Country } from '@/entities/country';
import { describe, expect, it } from 'vitest';
import { sortByPopulation } from './sort-by-population';

const countries: Country[] = [
  {
    name: 'France',
    data: [{ year: 2020, population: 67_000_000 }],
  },
  {
    name: 'Germany',
    data: [
      { year: 2019, population: 82_000_000 },
      { year: 2020, population: 83_000_000 },
    ],
  },
  {
    name: 'Andorra',
    data: [{ year: 2020, population: 77_000 }],
  },
];

describe('sortByPopulation', () => {
  it('returns the original array when sort direction is empty', () => {
    expect(sortByPopulation(countries, '')).toBe(countries);
  });

  it('sorts by latest population descending', () => {
    const names = sortByPopulation(countries, 'up').map(
      (country) => country.name
    );

    expect(names).toEqual(['Germany', 'France', 'Andorra']);
  });

  it('sorts by latest population ascending', () => {
    const names = sortByPopulation(countries, 'down').map(
      (country) => country.name
    );

    expect(names).toEqual(['Andorra', 'France', 'Germany']);
  });

  it('does not mutate the source array', () => {
    const source = [...countries];

    sortByPopulation(countries, 'up');

    expect(countries).toEqual(source);
  });
});
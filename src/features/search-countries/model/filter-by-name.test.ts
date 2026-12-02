import type { Country } from '@/entities/country';
import { describe, expect, it } from 'vitest';
import { filterByName } from './filter-by-name';

const countries: Country[] = [
  { name: 'Germany', data: [] },
  { name: 'France', data: [] },
  { name: 'United States', data: [] },
];

describe('filterByName', () => {
  it('returns all countries when query is empty', () => {
    expect(filterByName(countries, '')).toBe(countries);
    expect(filterByName(countries, '   ')).toBe(countries);
  });

  it('matches case-insensitively', () => {
    const result = filterByName(countries, 'germ');

    expect(result.map((country) => country.name)).toEqual(['Germany']);
  });

  it('returns an empty array when nothing matches', () => {
    expect(filterByName(countries, 'Japan')).toEqual([]);
  });
});
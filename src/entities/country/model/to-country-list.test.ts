import { describe, expect, it } from 'vitest';
import { toCountryList } from './to-country-list';

describe('toCountryList', () => {
  it('returns an empty array for missing dataset', () => {
    expect(toCountryList(undefined)).toEqual([]);
    expect(toCountryList(null)).toEqual([]);
  });

  it('maps record keys to country names', () => {
    const result = toCountryList({
      Germany: {
        iso_code: 'DEU',
        data: [{ year: 2020, population: 83_000_000 }],
      },
      France: {
        iso_code: 'FRA',
        data: [{ year: 2020, population: 67_000_000 }],
      },
    });

    expect(result).toEqual([
      {
        name: 'Germany',
        iso_code: 'DEU',
        data: [{ year: 2020, population: 83_000_000 }],
      },
      {
        name: 'France',
        iso_code: 'FRA',
        data: [{ year: 2020, population: 67_000_000 }],
      },
    ]);
  });
});
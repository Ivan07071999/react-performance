import type { Country } from '@/entities/country';

export type PopulationSort = '' | 'up' | 'down';

export function sortByPopulation(
  countries: Country[],
  population: PopulationSort
): Country[] {
  if (!population) {
    return countries;
  }

  return [...countries].sort((left, right) => {
    const leftPopulation =
      left.data[left.data.length - 1]?.population || 0;
    const rightPopulation =
      right.data[right.data.length - 1]?.population || 0;

    if (population === 'up') {
      return rightPopulation - leftPopulation;
    }

    return leftPopulation - rightPopulation;
  });
}

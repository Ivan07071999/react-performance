import type { Country, CountryDataset } from './types';

export function toCountryList(
  dataset: CountryDataset | null | undefined
): Country[] {
  if (!dataset) {
    return [];
  }

  return Object.entries(dataset).map(([name, value]) => ({
    name,
    ...value,
  }));
}

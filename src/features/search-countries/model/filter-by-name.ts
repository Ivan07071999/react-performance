import type { Country } from '@/entities/country';

export function filterByName(countries: Country[], query: string): Country[] {
  if (!query.trim()) {
    return countries;
  }

  return countries.filter((country) =>
    country.name.toLowerCase().includes(query.toLowerCase())
  );
}

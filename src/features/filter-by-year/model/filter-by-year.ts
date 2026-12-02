import type { Country } from '@/entities/country';

export function filterByYear(countries: Country[], year: string): Country[] {
  if (!year.trim()) {
    return countries;
  }

  const yearNum = Number(year);
  const result = countries.map((item) => {
    const filteredData = item.data.filter((entry) => entry.year === yearNum);

    return { ...item, data: filteredData };
  });

  return result.filter((item) => item.data.length > 0);
}

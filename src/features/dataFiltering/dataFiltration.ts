import { countriesType } from "@/shared/types/responseType";

export const filterByName = (countries: countriesType[], query: string) => {
  if (!query.trim()) return countries;
  return countries.filter((country) =>
    country.name.toLowerCase().includes(query.toLowerCase())
  );
};

export const filterByYear = (
  countries: countriesType[], year: string
) => {
  if(!year.trim()) return countries;
  const yearNum = Number(year);

  const resultData = countries.map(item => {
    const filteredData = item.data.filter(entry => entry.year === yearNum);

    return { ...item, data: filteredData };
  });

  return resultData.filter((item) => item.data.length > 0);
};

export const sortByPopulation = (
  countries: countriesType[], population: string
) => {
  if (!population) return countries;

  return [...countries]
    .sort((a, b) => {
      const aLastPopulation = a.data[a.data.length - 1]?.population || 0;
      const bLastPopulation = b.data[b.data.length - 1]?.population || 0;
      if (population === 'up') return bLastPopulation - aLastPopulation;
      return aLastPopulation - bLastPopulation;
    });
};

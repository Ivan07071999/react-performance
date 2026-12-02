'use client';

import { use, useMemo, useState } from 'react';
import { getCountries, toCountryList } from '@/entities/country';
import { FilterByYear, filterByYear } from '@/features/filter-by-year';
import {
  filterByName,
  SearchCountries,
} from '@/features/search-countries';
import {
  createEmissionSelection,
  SelectEmissions,
} from '@/features/select-emissions';
import {
  sortByPopulation,
  SortByPopulation,
  type PopulationSort,
} from '@/features/sort-by-population';
import { Button } from '@/shared/ui';
import { CountriesList } from './CountriesList';
import './CountriesBoard.css';

export function CountriesBoard() {
  const dataset = use(getCountries);
  const countries = useMemo(() => toCountryList(dataset), [dataset]);
  const [searchQuery, setSearchQuery] = useState('');
  const [year, setYear] = useState('');
  const [populationSort, setPopulationSort] = useState<PopulationSort>('');
  const [emissions, setEmissions] = useState(createEmissionSelection);

  const filteredCountries = useMemo(() => {
    const byName = filterByName(countries, searchQuery);
    const byYear = filterByYear(byName, year);

    return sortByPopulation(byYear, populationSort);
  }, [countries, populationSort, searchQuery, year]);

  const resetFilters = () => {
    setSearchQuery('');
    setYear('');
    setPopulationSort('');
  };

  return (
    <div className="board">
      <SearchCountries query={searchQuery} onSearch={setSearchQuery} />
      <div className="list">
        <div className="filtered-section">
          <FilterByYear
            records={countries[0]?.data ?? []}
            year={year}
            onYearChange={setYear}
          />
          <SortByPopulation
            direction={populationSort}
            onChange={setPopulationSort}
          />
          <Button onClick={resetFilters}>Reset</Button>
          <SelectEmissions value={emissions} onChange={setEmissions} />
        </div>
        <CountriesList
          countries={filteredCountries}
          emissions={emissions}
        />
      </div>
    </div>
  );
}

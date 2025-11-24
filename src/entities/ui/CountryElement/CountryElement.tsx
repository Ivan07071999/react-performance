'use client';
import { use, useMemo, useState } from 'react';
import './CountryElement.css';
import Table from '../table/Table';
import SearchSection from '@/widgets/components/SearchSection/SearchSection';
import fetchData from '@/entities/api/getCountries';
import { countriesType } from '@/shared/types/responseType';
import {
  filterByName, filterByYear,
  sortByPopulation
} from '@/features/dataFiltering/dataFilretung';
import Select from '@/shared/ui/Select/Select';
import MyButton from '@/shared/ui/MyButton/MyButton';

const CountryElement = () => {
  const getData = use(fetchData);

  const transformedData = useMemo(() => {
    if (!getData) return [];
    return Object.entries(getData)
      .map(([key, value]) => ({
        name: key,
        ...value,
      }));
  }, [getData]);
  console.log('data', transformedData);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [yearValue, setYearValue] = useState<string>('');
  const [populationSort, setPopulationSort] = useState<string>('');

  const filteredCountries = useMemo(() => {
    if (!transformedData) return [];
    let result: countriesType[] = transformedData;

    result = filterByName(result, searchQuery);
    result = filterByYear(result, yearValue);
    result = sortByPopulation(result, populationSort);
    console.log('result', result);

    return result;
  }, [populationSort, searchQuery, transformedData, yearValue]);

  const handleSortByPopulation = () => {
    if (populationSort !== 'up') {
      setPopulationSort('up');
    } else {
      setPopulationSort('down');
    }
  };

  const resetSortedValue = () => {
    setSearchQuery('');
    setYearValue('');
    setPopulationSort('');
  };

  return (
    <>
      <SearchSection setSearchQuery={setSearchQuery} />
      <div className="list">
        <Select
          data={transformedData[0].data}
          yearValue={yearValue}
          setYearValue={setYearValue}
        />
        <MyButton onClick={handleSortByPopulation}>Sort by population</MyButton>
        <MyButton onClick={resetSortedValue}>Reset</MyButton>
        {filteredCountries.map((country) => (
          <details name="fag" className="list-item" key={country.name}>
            <summary className="item-content">
              <strong className="name">{country.name}</strong>
              {country.iso_code && (
                <small className="iso">iso-code: {country.iso_code}</small>
              )}
              {country.data[country.data.length - 1]?.population && (
                <p className="population">
                  Population:{' '}
                  {country.data[country.data.length - 1]?.population}
                </p>
              )}
            </summary>
            <div className="accordion-content">
              <Table data={country.data} />
            </div>
          </details>
        ))}
      </div>
    </>
  );
};

export default CountryElement;

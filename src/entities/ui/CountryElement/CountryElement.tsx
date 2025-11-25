'use client';
import { use, useMemo, useState } from 'react';
import './CountryElement.css';
import SearchSection from '@/widgets/components/SearchSection/SearchSection';
import fetchData from '@/entities/api/getCountries';
import { countriesType } from '@/shared/types/responseType';
import {
  filterByName, filterByYear,
  sortByPopulation
} from '@/features/dataFiltering/dataFilretung';
import Select from '@/shared/ui/Select/Select';
import MyButton from '@/shared/ui/MyButton/MyButton';
import CountryDetails from '../CountryDetails/CountryDetails';
import Modal from '@/shared/ui/Modal/Modal';

const availableEmissions = [
  { key: 'methane', label: 'Methane' },
  { key: 'nitrous_oxide', label: 'Nitrous oxide' },
  { key: 'flaring_co2', label: 'Flaring co2' },
  { key: 'oil_co2', label: 'Oil co2' },
];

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

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [yearValue, setYearValue] = useState<string>('');
  const [populationSort, setPopulationSort] = useState<string>('');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [emissions, setEmissions] = useState<Record<string, boolean>>(() => {
    const initialState: Record<string, boolean> = {};
    availableEmissions.forEach((emission) => {
      initialState[emission.key] = false;
    });
    return initialState;
  });
  console.log(emissions);

  const handleGasChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setEmissions((prevEmissions) => ({
      ...prevEmissions,
      [name]: checked,
    }));
    console.log('Updated', {
      ...emissions,
      [name]: checked,
    });
  };

  const filteredCountries = useMemo(() => {
    if (!transformedData) return [];
    let result: countriesType[] = transformedData;

    result = filterByName(result, searchQuery);
    result = filterByYear(result, yearValue);
    result = sortByPopulation(result, populationSort);

    return result;
  }, [populationSort, searchQuery, transformedData, yearValue]);

  const handleSortByPopulation = () => {
    setPopulationSort(populationSort === 'up' ? 'down' : 'up');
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
        <div className="filtered-section">
          <Select
            data={transformedData[0].data}
            yearValue={yearValue}
            setYearValue={setYearValue}
          />
          <MyButton onClick={handleSortByPopulation}>
            Sort by population
          </MyButton>
          <MyButton onClick={resetSortedValue}>Reset</MyButton>
          <MyButton onClick={() => setIsOpen(true)}>Open</MyButton>
        </div>
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
          {availableEmissions.map((emission) => (
            <label key={emission.key}>
              <input
                type="checkbox"
                name={emission.key}
                checked={emissions[emission.key]}
                onChange={handleGasChange}
              />
              {emission.label}
            </label>
          ))}
        </Modal>
        {filteredCountries.map((country) => (
          <CountryDetails
            country={country}
            emission={emissions} key={country.name} />
        ))}
      </div>
    </>
  );
};

export default CountryElement;

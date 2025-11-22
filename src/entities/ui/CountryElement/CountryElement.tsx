'use client';
import fetchData from '@/entities/api/getCountries';
import { use, useMemo, useState } from 'react';
import './CountryElement.css';
import Table from '../table/Table';
import SearchSection from '@/widgets/components/SearchSection/SearchSection';

const CountryElement = () => {
  const data = use(fetchData);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const countries = useMemo(() => {
    if (!data) return [];
    return Object.entries(data)
      .filter(([key]) => key.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(([key, value]) => ({
        name: key,
        ...value,
      }));
  }, [data, searchQuery]);

  console.log(countries);

  return (
    <>
      <SearchSection
        setSearchQuery={setSearchQuery}
      />
      <div className="list">
        {countries.map((country) => (
          <details name="fag" className="list-item" key={country.name}>
            <summary className="item-content">
              <strong>{country.name}</strong>
              {country.iso_code && (
                <small className="iso">iso-code: {country.iso_code}</small>
              )}
              {country.data.at(-1).population && (
                <p className="population">
                  Population: {country.data.at(-1).population}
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

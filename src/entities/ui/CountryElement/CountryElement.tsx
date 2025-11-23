'use client';
//import fetchData from '@/entities/api/getCountries';
import { use, useEffect, useMemo, useState } from 'react';
import './CountryElement.css';
import Table from '../table/Table';
import SearchSection from '@/widgets/components/SearchSection/SearchSection';
import fetchData from '@/entities/api/getCountries';
import Select from '@/shared/ui/Select/Select';

const CountryElement = () => {
  const getData = use(fetchData);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [year, setYear] = useState<string>('');

  const countries = useMemo(() => {
    if (!getData) return [];
    return Object.entries(getData)
      .filter(([key]) => key.toLowerCase().includes(searchQuery.toLowerCase()))
      .map(([key, value]) => ({
        name: key,
        ...value,
      }));
  }, [getData, searchQuery]);

  //console.log(countries);

  const findForYear = () => {
    [...countries].map((item) => item.data
      .find((item) => item.year === Number(year)));
    console.log('fds', year);
  };

  useEffect(() => {
    console.log(year);
    findForYear();
  }, [year]);

  return (
    <>
      <SearchSection setSearchQuery={setSearchQuery} />
      <div className="list">
        <Select
          data={countries[1].data}
          setYear={setYear}
        />
        {countries.map((country) => (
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

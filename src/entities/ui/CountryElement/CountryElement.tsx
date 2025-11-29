'use client';
import { use, useMemo, useState } from 'react';
import './CountryElement.css';
import SearchSection from '@/widgets/components/SearchSection/SearchSection';
import fetchData from '@/entities/api/getCountries';
import { countriesType } from '@/shared/types/responseType';
import {
  filterByName, filterByYear,
  sortByPopulation
} from '@/features/dataFiltering/dataFiltration';
import Select from '@/shared/ui/Select/Select';
import MyButton from '@/shared/ui/MyButton/MyButton';
import Modal from '@/shared/ui/Modal/Modal';
import VirtualizedCountriesList
  from '@/shared/VirtualaizerCountriesList/VirtualizedCountriesList';
import { availableEmissions } from '@/shared/data/data';

const CountryElement = () => {
  const getData = use(fetchData);

  const transformedData = useMemo(() => {
    if (!getData) return [];
    return Object.entries(getData).map(([key, value]) => ({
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

  const handleGasChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setEmissions((prevEmissions) => ({
      ...prevEmissions,
      [name]: checked,
    }));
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
            data={transformedData[0]?.data || []}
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
          <h4>Select option:</h4>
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
        <VirtualizedCountriesList
          countries={filteredCountries}
          emissions={emissions}
        />
      </div>
    </>
  );
};

export default CountryElement;

// const CountryElement = () => {
//   const getData = use(fetchData);

//   const transformedData = useMemo(() => {
//     if (!getData) return [];
//     return Object.entries(getData)
//       .map(([key, value]) => ({
//         name: key,
//         ...value,
//       }));
//   }, [getData]);

//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [yearValue, setYearValue] = useState<string>('');
//   const [populationSort, setPopulationSort] = useState<string>('');
//   const [isOpen, setIsOpen] = useState<boolean>(false);
//   const [emissions, setEmissions] = useState<Record<string, boolean>>(() => {
//     const initialState: Record<string, boolean> = {};
//     availableEmissions.forEach((emission) => {
//       initialState[emission.key] = false;
//     });
//     return initialState;
//   });
//   console.log(emissions);

//   const handleGasChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, checked } = event.target;
//     setEmissions((prevEmissions) => ({
//       ...prevEmissions,
//       [name]: checked,
//     }));
//     console.log('Updated', {
//       ...emissions,
//       [name]: checked,
//     });
//   };

//   const filteredCountries = useMemo(() => {
//     if (!transformedData) return [];
//     let result: countriesType[] = transformedData;

//     result = filterByName(result, searchQuery);
//     result = filterByYear(result, yearValue);
//     result = sortByPopulation(result, populationSort);

//     return result;
//   }, [populationSort, searchQuery, transformedData, yearValue]);

//   const handleSortByPopulation = () => {
//     setPopulationSort(populationSort === 'up' ? 'down' : 'up');
//   };

//   const resetSortedValue = () => {
//     setSearchQuery('');
//     setYearValue('');
//     setPopulationSort('');
//   };

//   return (
//     <>
//       <SearchSection setSearchQuery={setSearchQuery} />
//       <div className="list">
//         <div className="filtered-section">
//           <Select
//             data={transformedData[0].data}
//             yearValue={yearValue}
//             setYearValue={setYearValue}
//           />
//           <MyButton onClick={handleSortByPopulation}>
//             Sort by population
//           </MyButton>
//           <MyButton onClick={resetSortedValue}>Reset</MyButton>
//           <MyButton onClick={() => setIsOpen(true)}>Open</MyButton>
//         </div>
//         <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
//           {availableEmissions.map((emission) => (
//             <label key={emission.key}>
//               <input
//                 type="checkbox"
//                 name={emission.key}
//                 checked={emissions[emission.key]}
//                 onChange={handleGasChange}
//               />
//               {emission.label}
//             </label>
//           ))}
//         </Modal>
//         <div>
//           {filteredCountries.map((country) => (
//             <CountryDetails
//               country={country}
//               emission={emissions}
//               key={country.name}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };


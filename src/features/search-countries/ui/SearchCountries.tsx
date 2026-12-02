'use client';

import { Button, TextInput } from '@/shared/ui';
import {
  useEffect,
  useState,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from 'react';
import styles from './SearchCountries.module.css';

type SearchCountriesProps = {
  query: string;
  onSearch: Dispatch<SetStateAction<string>>;
};

export function SearchCountries({ query, onSearch }: SearchCountriesProps) {
  const [inputValue, setInputValue] = useState(query);

  useEffect(() => {
    setInputValue(query);
  }, [query]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(inputValue);
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <search className={styles.searchSection}>
      <form className={styles.form} onSubmit={handleSearch}>
        <TextInput
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Search countries"
          aria-label="Search countries"
        />
        <Button type="submit" variant="primary">
          Search
        </Button>
      </form>
    </search>
  );
}

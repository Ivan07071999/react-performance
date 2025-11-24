import MyButton from '@/shared/ui/MyButton/MyButton';
import MyInput from '@/shared/ui/MyInput/MyInput';
import styles from './SearchSection..module.css';
import { useState } from 'react';

type SearchSectionProps = {
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
};

const SearchSection = ({
  setSearchQuery }: SearchSectionProps) => {

  const [inputValue, setInputValue] = useState<string>('');

  const handleSearch = () => {
    setSearchQuery(inputValue);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <search className={styles.searchSection}>
      <div className={styles.form}>
        <MyInput
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Search..."
        />
        <MyButton onClick={handleSearch}>Search</MyButton>
      </div>
    </search>
  );
};

export default SearchSection;

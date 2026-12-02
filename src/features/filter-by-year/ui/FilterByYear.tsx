import type { CountryRecord } from '@/entities/country';
import type { Dispatch, SetStateAction } from 'react';
import './FilterByYear.css';

type FilterByYearProps = {
  records: CountryRecord[];
  year: string;
  onYearChange: Dispatch<SetStateAction<string>>;
};

export function FilterByYear({
  records,
  year,
  onYearChange,
}: FilterByYearProps) {
  return (
    <select
      value={year}
      onChange={(event) => onYearChange(event.target.value)}
      name="years"
      className="select"
      aria-label="Year"
    >
      <option value="">All years</option>
      {records.map((item, index) => (
        <option key={index} value={item.year} className="options">
          {item.year}
        </option>
      ))}
    </select>
  );
}

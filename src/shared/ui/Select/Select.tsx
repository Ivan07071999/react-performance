import { dataTypes } from "@/shared/types/responseType";
import './Select.css';
import React, { useState } from "react";

const Select = ({
  data,
  setYear
}: {
  data: dataTypes[];
  setYear: React.Dispatch<React.SetStateAction<string>>
}) => {
  const [selectValue, setSelectedValue] = useState<string>('');

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = event.target.value;
    setSelectedValue(newValue);
    setYear(newValue);
  };

  return (
    <select
      value={selectValue}
      onChange={handleChange} name="years" className="select">
      <option>Select year</option>
      {data.map((item, index: number) => (
        <option key={index} value={item.year} className="options">
          {item.year}
        </option>
      ))}
    </select>
  );
};

export default Select;

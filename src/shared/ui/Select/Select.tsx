import { dataTypes } from "@/shared/types/responseType";
import './Select.css';
import { Dispatch, SetStateAction} from "react";

const Select = ({
  data,
  yearValue,
  setYearValue
}: {
  data: dataTypes[],
  yearValue: string,
  setYearValue: Dispatch<SetStateAction<string>>
}) => {

  return (
    <select
      value={yearValue}
      onChange={e => setYearValue(e.target.value)}
      name="years"
      className="select"
    >
      <option value="">Select year</option>
      {data.map((item, index: number) => (
        <option key={index} value={item.year} className="options">
          {item.year}
        </option>
      ))}
    </select>
  );
};

export default Select;

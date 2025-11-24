import { dataTypes } from '@/shared/types/responseType';
import './Table.css';

const Table = ({ data }: { data: dataTypes[] }) => {

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Year</th>
          <th>Population</th>
          <th>Carbon dioxide</th>
          <th>CO2 per capita</th>
        </tr>
      </thead>
      <tbody>
        {data.map((country: dataTypes, index: number) => (
          <tr key={index}>
            <td>{country.year ?? 'N/A'}</td>
            <td>{country.population ?? 'N/A'}</td>
            <td>{country.cement_co2 ?? 'N/A'}</td>
            <td>{country.cement_co2_per_capita ?? 'N/A'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;

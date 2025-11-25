'use client';
import { dataTypes } from '@/shared/types/responseType';
import './Table.css';

const Table = ({
  data,
  emission,
}: {
  data: dataTypes[];
  emission: Record<string, boolean>;
}) => {

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Year</th>
          <th>Population</th>
          <th>Carbon dioxide</th>
          <th>CO2 per capita</th>
          {emission.methane && <th>Methane</th>}
          {emission.nitrous_oxide && <th>Nitrous oxide</th>}
          {emission.flaring_co2 && <th>Flaring co2</th>}
          {emission.oil_co2 && <th>Oil co2</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((country: dataTypes, index: number) => (
          <tr key={index}>
            <td>{country.year ?? 'N/A'}</td>
            <td>{country.population ?? 'N/A'}</td>
            <td>{country.cement_co2?.toFixed(3) ?? 'N/A'}</td>
            <td>{country.cement_co2_per_capita?.toFixed(3) ?? 'N/A'}</td>
            {emission.methane &&
             <td>{country.methane?.toFixed(3) ?? 'N/A'}</td>}
            {emission.nitrous_oxide && (
              <td>{country.nitrous_oxide?.toFixed(3) ?? 'N/A'}</td>
            )}
            {emission.flaring_co2 && (
              <td>{country.flaring_co2?.toFixed(3) ?? 'N/A'}</td>
            )}
            {emission.oil_co2 &&
             <td>{country.oil_co2?.toFixed(3) ?? 'N/A'}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;

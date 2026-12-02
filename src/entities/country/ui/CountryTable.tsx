import type { CountryRecord, EmissionSelection } from '../model/types';
import './CountryTable.css';

type CountryTableProps = {
  data: CountryRecord[];
  emission: EmissionSelection;
};

export function CountryTable({ data, emission }: CountryTableProps) {
  return (
    <div className="table-wrap">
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
          {data.map((record, index) => (
            <tr key={index}>
              <td>{record.year ?? 'N/A'}</td>
              <td>{record.population?.toLocaleString('en-US') ?? 'N/A'}</td>
              <td>{record.cement_co2?.toFixed(3) ?? 'N/A'}</td>
              <td>{record.cement_co2_per_capita?.toFixed(3) ?? 'N/A'}</td>
              {emission.methane && (
                <td>{record.methane?.toFixed(3) ?? 'N/A'}</td>
              )}
              {emission.nitrous_oxide && (
                <td>{record.nitrous_oxide?.toFixed(3) ?? 'N/A'}</td>
              )}
              {emission.flaring_co2 && (
                <td>{record.flaring_co2?.toFixed(3) ?? 'N/A'}</td>
              )}
              {emission.oil_co2 && (
                <td>{record.oil_co2?.toFixed(3) ?? 'N/A'}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

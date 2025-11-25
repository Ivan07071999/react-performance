import { countriesType } from '@/shared/types/responseType';
import Table from '../table/Table';

const CountryDetails = ({
  country,
  emission,
}: {
  country: countriesType;
  emission: Record<string, boolean>;
}) => {
  return (
    <details name="fag" className="list-item">
      <summary className="item-content">
        <strong className="name">{country.name}</strong>
        {country.iso_code && (
          <small className="iso">iso-code: {country.iso_code}</small>
        )}
        {country.data[country.data.length - 1]?.population && (
          <p className="population">
            Population: {country.data[country.data.length - 1]?.population}
          </p>
        )}
      </summary>
      <div className="accordion-content">
        <Table data={country.data} emission={emission} />
      </div>
    </details>
  );
};

export default CountryDetails;

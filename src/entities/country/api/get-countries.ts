import type { CountryDataset } from '../model/types';

const BASE_URL = 'https://owid-public.owid.io/data/co2/owid-co2-data.json';

export const getCountries: Promise<CountryDataset> = new Promise(
  (resolve, reject) => {
    fetch(BASE_URL)
      .then((response) => response.json())
      .then((data) => resolve(data))
      .catch(reject);
  }
);

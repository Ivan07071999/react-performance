import { getDataType } from '@/shared/types/responseType';

const BASE_URL = 'https://owid-public.owid.io/data/co2/owid-co2-data.json';

const fetchData: Promise<getDataType> = new Promise((resolve, reject) => {
  fetch(BASE_URL)
    .then((res) => res.json())
    .then((data) => resolve(data))
    .catch(reject);
});

export default fetchData;
// export default function fetchData() {
//   return fetch(BASE_URL).then((res) => res.json());
// };

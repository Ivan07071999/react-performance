export type dataTypes = {
  year?: number;
  population?: number;
  cement_co2?: number;
  cement_co2_per_capita?: number;
  cumulative_cement_co2?: number;
  methane?: number;
  nitrous_oxide?: number;
  flaring_co2?: number;
  oil_co2?: number;
};

export type countriesType = {
  name: string;
  iso_code?: string;
  data: dataTypes[]
};

export type valueType = {
  data: dataTypes[];
  iso_code?: string;
};

export type getDataType = Record<string, valueType>

export interface ICountryComponentProps {
  data: Promise<getDataType>;
 }

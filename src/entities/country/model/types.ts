export type CountryRecord = {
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

export type Country = {
  name: string;
  iso_code?: string;
  data: CountryRecord[];
};

export type CountryDataset = Record<string, Omit<Country, 'name'>>;

export type EmissionSelection = Record<string, boolean>;

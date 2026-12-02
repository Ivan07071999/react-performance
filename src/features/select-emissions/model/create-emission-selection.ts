import {
  availableEmissions,
  type EmissionSelection,
} from '@/entities/country';

export function createEmissionSelection(): EmissionSelection {
  const initialState: EmissionSelection = {};

  availableEmissions.forEach((emission) => {
    initialState[emission.key] = false;
  });

  return initialState;
}

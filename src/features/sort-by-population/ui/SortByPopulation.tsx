import { Button } from '@/shared/ui';
import type { Dispatch, SetStateAction } from 'react';
import type { PopulationSort } from '../model/sort-by-population';

type SortByPopulationProps = {
  direction: PopulationSort;
  onChange: Dispatch<SetStateAction<PopulationSort>>;
};

export function SortByPopulation({
  direction,
  onChange,
}: SortByPopulationProps) {
  const handleSort = () => {
    onChange(direction === 'up' ? 'down' : 'up');
  };

  const label =
    direction === 'up'
      ? 'Largest first'
      : direction === 'down'
        ? 'Smallest first'
        : 'Population';

  return <Button onClick={handleSort}>{label}</Button>;
}

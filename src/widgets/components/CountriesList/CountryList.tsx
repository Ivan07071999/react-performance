'use client';
import { Suspense } from 'react';
import CountryElement from '@/entities/ui/CountryElement/CountryElement';
import Skeleton from '@/shared/ui/Skeleton/Skeleton';

const CountriesList = () => {

  return (
    <section>
      <Suspense fallback={<Skeleton />}>
        <CountryElement />
      </Suspense>
    </section>
  );
};

export default CountriesList;


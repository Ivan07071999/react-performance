'use client';

import {
  CountryDetails,
  type Country,
  type EmissionSelection,
} from '@/entities/country';
import { Skeleton } from '@/shared/ui';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useRef } from 'react';
import './CountriesList.css';

type CountriesListProps = {
  countries: Country[];
  emissions: EmissionSelection;
};

export function CountriesList({ countries, emissions }: CountriesListProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const rowVirtualizer = useVirtualizer({
    count: countries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64,
    overscan: 5,
  });
  const virtualItems = rowVirtualizer.getVirtualItems();

  if (countries.length === 0) {
    return (
      <div className="scroll-container">
        <p className="empty">No places match these filters.</p>
      </div>
    );
  }

  return (
    <div className="scroll-container" ref={parentRef}>
      {virtualItems.length === 0 ? (
        <div className="list-loader">
          <Skeleton />
        </div>
      ) : (
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            position: 'relative',
          }}
        >
          {virtualItems.map((virtualItem) => {
            const country = countries[virtualItem.index];

            return (
              <div
                className="container-item"
                key={virtualItem.key}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${virtualItem.size}px`,
                  transform: `translateY(${virtualItem.start}px)`,
                }}
              >
                <CountryDetails country={country} emission={emissions} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

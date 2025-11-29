import CountryDetails from "@/entities/ui/CountryDetails/CountryDetails";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { countriesType } from "../types/responseType";
import Skeleton from "../ui/Skeleton/Skeleton";

const VirtualizedCountriesList = ({
  countries,
  emissions,
}: {
  countries: countriesType[];
  emissions: Record<string, boolean>;
}) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: countries.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 70,
    overscan: 5,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div className="scroll-container" ref={parentRef}>
      {virtualItems.length === 0 ? (
        <div className="list-loader"><Skeleton /></div>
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
};

export default VirtualizedCountriesList;

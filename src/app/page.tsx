import { Suspense } from 'react';
import { Skeleton } from '@/shared/ui';
import { CountriesBoard } from '@/widgets/countries-board';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>Emissions</h1>
        <p>Yearly greenhouse-gas figures by country and region.</p>
      </div>
      <section>
        <Suspense fallback={<Skeleton />}>
          <CountriesBoard />
        </Suspense>
      </section>
    </div>
  );
}

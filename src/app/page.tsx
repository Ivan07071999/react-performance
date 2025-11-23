import styles from "./page.module.css";
import CountryElement from "@/entities/ui/CountryElement/CountryElement";
import { Suspense } from "react";
import Skeleton from "@/shared/ui/Skeleton/Skeleton";

export default function Home() {

  return (
    <div className={styles.page}>

      <section>
        <Suspense fallback={<Skeleton />}>
          <CountryElement />
        </Suspense>
      </section>
    </div>
  );
}

import CountriesList from "@/widgets/components/CountriesList/CountryList";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <CountriesList />
    </div>
  );
}

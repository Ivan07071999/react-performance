import Link from 'next/link';
import logo from '../../../../public/logo.jpg';
import Image from 'next/image';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles['logo-container']}>
        <Image src={logo} alt={'Logo'} width={50} height={50} />
        <h4>Carbon dioxide emissions</h4>
      </div>

      <nav className={styles.navigation}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
      </nav>
    </header>
  );
};

export default Header;

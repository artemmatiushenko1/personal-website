import { useEffect, useState } from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  // Pages are prerendered, so the year is corrected in the browser. Starting
  // from a fixed value keeps the first render the same on both sides.
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={styles.footer}>
      © {year} Artem Matiushenko. All rights reserved
    </footer>
  );
};

export default Footer;

import { useEffect, useState } from 'react';
import { cx } from 'utils/cx';
import styles from './Footer.module.css';

const Footer = ({ aboveTabBar = false }) => {
  // Pages are prerendered, so the year is corrected in the browser. Starting
  // from a fixed value keeps the first render the same on both sides.
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className={cx(styles.footer, aboveTabBar && styles.aboveTabBar)}>
      © {year} Artem Matiushenko. All rights reserved
    </footer>
  );
};

export default Footer;

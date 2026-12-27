'use client';

import { usePathname } from 'next/navigation';
import { cx } from 'utils/cx';
import styles from './template.module.css';

// Remounts on every navigation, so each page fades in.
// Home is skipped because its hero has its own entrance.
const Template = ({ children }) => {
  const pathname = usePathname();

  return (
    <div className={cx(styles.page, pathname !== '/' && styles.fade)}>
      {children}
    </div>
  );
};

export default Template;

import { cx } from 'utils/cx';
import styles from './ScrollTopFab.module.css';
import Arrow from 'public/icons/icon-arrow.svg';
import { useEffect, useState } from 'react';

const PAGE_OFFSET = 20;

const Fab = () => {
  const [ableScrollTop, setAbleScrollTop] = useState(false);

  const onScrollHandler = () => {
    if (
      document.body.scrollTop > PAGE_OFFSET ||
      document.documentElement.scrollTop > PAGE_OFFSET
    ) {
      setAbleScrollTop(true);
    } else {
      setAbleScrollTop(false);
    }
  };

  const scrollToTop = () => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  };

  useEffect(() => {
    window.addEventListener('scroll', onScrollHandler);

    return () => {
      window.removeEventListener('scroll', onScrollHandler);
    };
  }, []);

  return (
    <button
      onClick={scrollToTop}
      className={cx(styles.box, !ableScrollTop && styles.hidden)}
    >
      <Arrow className={styles.arrowIcon} />
    </button>
  );
};

export default Fab;

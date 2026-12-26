import { cx } from 'utils/cx';
import styles from './Section.module.css';

export const Section = ({ children, className, id }) => {
  return (
    <section id={id} className={cx(styles.section, className)}>
      {children}
    </section>
  );
};

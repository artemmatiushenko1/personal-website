import { cx } from 'utils/cx';
import styles from './Section.module.css';

export const Section = ({ children, className, id, lang }) => {
  return (
    <section id={id} lang={lang} className={cx(styles.section, className)}>
      {children}
    </section>
  );
};

import styles from './Section.module.css';

export const Section = ({ children, className, id }) => {
  const classes = [styles.section, className].filter(Boolean).join(' ');
  return (
    <section id={id} className={classes}>
      {children}
    </section>
  );
};

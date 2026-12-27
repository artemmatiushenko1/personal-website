import { Oval } from 'react-loader-spinner';
import styles from './Spinner.module.css';

const Spinner = () => {
  return (
    <div className={styles.box}>
      <Oval
        ariaLabel="loading-indicator"
        height={40}
        width={40}
        strokeWidth={3}
        color="var(--color-text)"
        secondaryColor="transparent"
      />
    </div>
  );
};

export default Spinner;

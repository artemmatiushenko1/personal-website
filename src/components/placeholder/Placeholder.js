import styles from './Placeholder.module.css';
import { Spinner } from 'components/spinner';

const Placeholder = () => {
  return (
    <div className={styles.placeholderContainer}>
      <Spinner />
    </div>
  );
};

export default Placeholder;

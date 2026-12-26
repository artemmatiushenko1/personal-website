import { cx } from 'utils/cx';
import styles from './Container.module.css';

const Container = ({ children, className }) => {
  return <div className={cx(styles.container, className)}>{children}</div>;
};

export default Container;

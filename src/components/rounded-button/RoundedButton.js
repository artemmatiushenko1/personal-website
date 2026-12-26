import { cx } from 'utils/cx';
import styles from './RoundedButton.module.css';

const RoundedButton = ({
  icon,
  children,
  onClick,
  className,
  type,
  disabled = false,
}) => {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={cx(styles.button, className)}
      type={type}
    >
      {icon}
      {children}
    </button>
  );
};

export default RoundedButton;

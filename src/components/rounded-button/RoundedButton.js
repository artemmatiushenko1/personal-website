import styles from './RoundedButton.module.css';

const RoundedButton = ({
  icon,
  children,
  onClick,
  className,
  type,
  disabled = false,
}) => {
  const classes = [styles.button, className].filter(Boolean).join(' ');

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={classes}
      type={type}
    >
      {icon}
      {children}
    </button>
  );
};

export default RoundedButton;

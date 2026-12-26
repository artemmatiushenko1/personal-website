import styles from './HamburgerButton.module.css';

const HamburgerButton = ({ onClick, isActive }) => {
  return (
    <div className={styles.box} onClick={onClick}>
      <div>
        <span className={styles.lineTop} data-active={isActive} />
        <span className={styles.lineMiddle} data-active={isActive} />
        <span className={styles.lineBottom} data-active={isActive} />
      </div>
    </div>
  );
};

export default HamburgerButton;

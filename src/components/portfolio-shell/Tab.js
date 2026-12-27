import { useAnimation, useReducedMotion } from 'motion/react';
import NavLink from 'components/nav-link/NavLink';
import styles from './PortfolioShell.module.css';

const Tab = ({ Icon, children, ...props }) => {
  const iconControls = useAnimation();
  const reducedMotion = useReducedMotion();

  const playIcon = () => {
    if (!reducedMotion) {
      iconControls.start('animate');
    }
  };

  return (
    <NavLink
      className={styles.tab}
      // A touch also counts as entering, and would play the icon twice
      onPointerEnter={(e) => e.pointerType === 'mouse' && playIcon()}
      onNavigate={playIcon}
      {...props}
    >
      <span className={styles.icon}>
        <Icon controls={iconControls} />
      </span>
      {children}
    </NavLink>
  );
};

export default Tab;

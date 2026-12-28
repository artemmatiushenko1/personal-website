'use client';

import { useAnimation, useReducedMotion } from 'motion/react';
import styles from './IconButton.module.css';

const IconButton = ({ Icon, href, title }) => {
  const iconControls = useAnimation();
  const reducedMotion = useReducedMotion();

  const playIcon = () => {
    if (!reducedMotion) {
      iconControls.start('animate');
    }
  };

  return (
    <a
      className={styles.button}
      href={href}
      target="_blank"
      title={title}
      onPointerEnter={playIcon}
      onPointerLeave={() => iconControls.start('normal')}
    >
      <Icon controls={iconControls} />
    </a>
  );
};

export default IconButton;

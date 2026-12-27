'use client';

import { useAnimation, useReducedMotion } from 'motion/react';
import styles from './LinkBox.module.css';

const LinkBox = ({ title, desc, Icon, color, url }) => {
  const iconControls = useAnimation();
  const reducedMotion = useReducedMotion();

  const playIcon = () => {
    if (!reducedMotion) {
      iconControls.start('animate');
    }
  };

  return (
    <div className={styles.box} style={{ '--brand-color': color }}>
      <a
        className={styles.link}
        href={url}
        target="_blank"
        onPointerEnter={playIcon}
        onPointerLeave={() => iconControls.start('normal')}
      >
        <span className={styles.icon}>
          <Icon controls={iconControls} />
        </span>
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{desc}</p>
        </div>
      </a>
    </div>
  );
};

export default LinkBox;

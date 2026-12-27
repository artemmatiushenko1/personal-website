'use client';

import Link from 'next/link';
import { useAnimation, useReducedMotion } from 'motion/react';
import { ArrowLeftIcon } from 'components/animated-icons';
import styles from './BackLink.module.css';

const BackLink = ({ href, children }) => {
  const iconControls = useAnimation();
  const reducedMotion = useReducedMotion();

  return (
    <Link
      href={href}
      className={styles.link}
      onPointerEnter={() => {
        if (!reducedMotion) {
          iconControls.start('animate');
        }
      }}
    >
      <span className={styles.icon}>
        <ArrowLeftIcon controls={iconControls} />
      </span>
      {children}
    </Link>
  );
};

export default BackLink;

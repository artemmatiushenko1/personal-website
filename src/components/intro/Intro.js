'use client';

import styles from './Intro.module.css';
import { RoundedButton } from 'components/rounded-button';
import { Section } from 'components/section';
import MouseIcon from 'public/icons/icon-mouse.svg';
import { motion } from 'motion/react';

const Intro = () => {
  const onMoreButtonClickHandler = () => {
    window.location.href = '#about';
  };

  return (
    <Section className={styles.section}>
      <div className={styles.photoWrapper}>
        <motion.img
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          src="/images/home-image.jpg"
          alt="Artem Matiushenko self portrait inspired by Sweet tooth"
        />
      </div>
      <motion.div
        className={styles.textWrapper}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className={styles.title}>
          <span>Artem </span>
          <span>Matiushenko</span>
        </h1>
        <p className={styles.description}>
          photographer & digital artist <span>from Ukraine</span>
        </p>
      </motion.div>
      <motion.div
        className={styles.buttonBox}
        initial={{ y: '100%', x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <RoundedButton
          className={styles.aboutButton}
          icon={<MouseIcon />}
          onClick={onMoreButtonClickHandler}
        />
      </motion.div>
    </Section>
  );
};

export default Intro;

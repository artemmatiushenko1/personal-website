'use client';

import styles from './Intro.module.css';
import { RoundedButton } from 'components/rounded-button';
import { Section } from 'components/section';
import MouseIcon from 'public/icons/icon-mouse.svg';

const Intro = () => {
  const onMoreButtonClickHandler = () => {
    window.location.href = '#about';
  };

  return (
    <Section className={styles.section}>
      <div className={styles.photoWrapper}>
        <img
          src="/images/home-image.jpg"
          alt="Artem Matiushenko self portrait inspired by Sweet tooth"
        />
      </div>
      <div className={styles.textWrapper}>
        <h1 className={styles.title}>
          <span>Artem </span>
          <span>Matiushenko</span>
        </h1>
        <p className={styles.description}>
          photographer & digital artist <span>from Ukraine</span>
        </p>
      </div>
      <div className={styles.buttonBox}>
        <RoundedButton
          className={styles.aboutButton}
          icon={<MouseIcon />}
          onClick={onMoreButtonClickHandler}
        />
      </div>
    </Section>
  );
};

export default Intro;

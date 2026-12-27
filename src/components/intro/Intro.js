'use client';

import styles from './Intro.module.css';
import { RoundedButton } from 'components/rounded-button';
import { EdgeDispersion } from 'components/edge-dispersion';
import { PhotoCarousel } from 'components/photo-carousel';
import { Section } from 'components/section';
import MouseIcon from 'public/icons/icon-mouse.svg';

const Intro = () => {
  const onMoreButtonClickHandler = () => {
    window.location.href = '#about';
  };

  return (
    <Section className={styles.section}>
      <PhotoCarousel />
      {/* Stays put, so cards come into focus as they move inward */}
      <EdgeDispersion />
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

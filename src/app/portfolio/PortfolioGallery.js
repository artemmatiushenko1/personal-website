'use client';

import { useState } from 'react';
import styles from 'src/styles/pages/Portfolio.module.css';
import { Section } from 'components/section';
import Container from 'components/container';
import Lightbox from 'yet-another-react-lightbox';
import { Photo } from 'components/photo';
import { getImageKitUrl } from 'src/utils';
import { easeOutExpoCss, easeSheetCss } from 'styles/animations/easings';

const lightboxAnimation = {
  navigation: 300,
  swipe: 500,
  easing: {
    navigation: easeOutExpoCss,
    swipe: easeSheetCss,
  },
};

const PortfolioGallery = ({ artworks }) => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          {artworks.map(({ imgUrl, id, year, name }, i) => {
            return (
              <Photo
                key={id}
                src={getImageKitUrl(imgUrl, {
                  width: 800,
                  quality: 80,
                  format: 'auto',
                })}
                alt={name}
                year={year}
                onClick={() => setLightboxIndex(i)}
              />
            );
          })}
        </div>
      </Container>
      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        animation={lightboxAnimation}
        slides={artworks.map(({ imgUrl, name }) => ({
          src: getImageKitUrl(imgUrl, { quality: 90, format: 'auto' }),
          alt: name,
        }))}
      />
    </Section>
  );
};

export default PortfolioGallery;

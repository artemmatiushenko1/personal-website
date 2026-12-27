'use client';

import { useState } from 'react';
import styles from 'src/styles/pages/Portfolio.module.css';
import { Section } from 'components/section';
import Container from 'components/container';
import Lightbox from 'yet-another-react-lightbox';
import { PageHeader } from 'components/page-header';
import { Photo } from 'components/photo';
import { getImageKitUrl } from 'src/utils';
import { easeOutQuadCss } from 'styles/animations/easings';

// Photos cross the whole screen, so a steeper curve or a shorter duration makes
// them skip hundreds of pixels per frame and flicker
const lightboxAnimation = {
  navigation: 400,
  swipe: 500,
  easing: {
    navigation: easeOutQuadCss,
    swipe: easeOutQuadCss,
  },
};

// No gap between slides, so the screen never goes blank between two photos
const lightboxCarousel = { spacing: 0 };

// For example "48 photos, 2018–2026"
const getSummary = (artworks) => {
  if (artworks.length === 0) {
    return null;
  }

  const count = `${artworks.length} ${artworks.length === 1 ? 'photo' : 'photos'}`;
  const years = artworks.map(({ year }) => Number(year)).filter(Boolean);
  if (years.length === 0) {
    return count;
  }

  const first = Math.min(...years);
  const last = Math.max(...years);

  return `${count}, ${first === last ? first : `${first}–${last}`}`;
};

const PortfolioGallery = ({ artworks }) => {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  return (
    <Section className={styles.section}>
      <Container>
        <PageHeader title="Portfolio" description={getSummary(artworks)} />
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
        carousel={lightboxCarousel}
        slides={artworks.map(({ imgUrl, name }) => ({
          src: getImageKitUrl(imgUrl, { quality: 90, format: 'auto' }),
          alt: name,
        }))}
      />
    </Section>
  );
};

export default PortfolioGallery;

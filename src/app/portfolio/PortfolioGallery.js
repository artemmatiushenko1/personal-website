'use client';

import { useEffect, useState } from 'react';
import styles from 'src/styles/pages/Portfolio.module.css';
import { Section } from 'components/section';
import Container from 'components/container';
import Lightbox from 'yet-another-react-lightbox';
import { Photo } from 'components/photo';
import RestoreIcon from 'public/icons/icon-restore.svg';
import { Select } from 'components/select';
import { filterArtworks, getImageKitUrl } from 'src/utils';

const categoriesOptions = [
  { value: 'art', label: 'art' },
  { value: 'portrait', label: 'portrait' },
  { value: 'nature', label: 'nature' },
  { value: 'food', label: 'food' },
];

const yearOptions = [
  { value: '2026', label: '2026' },
  { value: '2025', label: '2025' },
  { value: '2024', label: '2024' },
  { value: '2023', label: '2023' },
  { value: '2022', label: '2022' },
  { value: '2021', label: '2021' },
  { value: '2020', label: '2020' },
  { value: '2019', label: '2019' },
  { value: '2018', label: '2018' },
];

const PortfolioGallery = ({ artworks }) => {
  const [filteredArtworks, setFilteredArtworks] = useState(artworks);
  const [category, setCategory] = useState(null);
  const [year, setYear] = useState(null);
  const [filtersTouched, setFiltersTouched] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  useEffect(() => {
    const filter = filterArtworks(
      { category: category?.value, year: year?.value },
      artworks
    );
    setFilteredArtworks(filter);
  }, [year, category]);

  const onCategoryChangeHandler = (value) => {
    setCategory(value);
    setFiltersTouched(true);
  };

  const onYearChangeHandler = (value) => {
    setYear(value);
    setFiltersTouched(true);
  };

  const onResetFilterClickHandler = () => {
    setFilteredArtworks(artworks);
    setYear(null);
    setCategory(null);
  };

  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.selectsWrapper}>
          <Select
            options={yearOptions}
            placeholder="Year"
            value={year}
            onChange={onYearChangeHandler}
            instanceId="year-select"
          />
          <Select
            options={categoriesOptions}
            placeholder="Type"
            value={category}
            onChange={onCategoryChangeHandler}
            instanceId="type-select"
          />
          <div
            className={styles.buttonResetFilter}
            onClick={onResetFilterClickHandler}
          >
            <RestoreIcon />
          </div>
        </div>
        <div className={styles.grid}>
          {filteredArtworks.map(({ imgUrl, id, year, name }, i) => {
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
        slides={filteredArtworks.map(({ imgUrl, name }) => ({
          src: getImageKitUrl(imgUrl, { quality: 90, format: 'auto' }),
          alt: name,
        }))}
      />
      {filtersTouched && filteredArtworks.length === 0 ? (
        <div className={styles.filterMessage}>Nothing was found 🙃</div>
      ) : null}
    </Section>
  );
};

export default PortfolioGallery;

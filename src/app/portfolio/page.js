import { PageHeader } from 'components/page-header';
import { PhotoGrid } from 'components/photo-grid';
import { Section } from 'components/section';
import { getFirestoreRecords } from 'lib/api';
import { getPhotosSummary, sortByDate } from 'src/utils';
import styles from 'styles/pages/Portfolio.module.css';
import { createMetadata } from 'utils/createMetadata';

const currentYear = new Date().getFullYear();

export const metadata = createMetadata({
  title: 'Portfolio - Artem Matiushenko',
  description: `Gallery of photo artworks created during 2018 and ${currentYear} years by Artem Matiushenko`,
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, artworks, photo, photography, gallery',
  path: '/portfolio',
});

const Portfolio = async () => {
  const photos = sortByDate(await getFirestoreRecords('artworks'));

  return (
    <Section className={styles.section}>
      <div className={styles.header}>
        <PageHeader title="Library" description={getPhotosSummary(photos)} />
      </div>
      <PhotoGrid photos={photos} />
    </Section>
  );
};

export default Portfolio;

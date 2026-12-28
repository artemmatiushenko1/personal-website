import { AlbumList } from 'components/album-list';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { getAlbums } from 'lib/albums';
import styles from 'styles/pages/Portfolio.module.css';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'Albums - Artem Matiushenko',
  description: 'Photo series by Artem Matiushenko',
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, photo series, albums',
  path: '/portfolio/albums',
});

const Albums = async () => {
  const albums = await getAlbums();

  return (
    <Section className={styles.section}>
      <div className={styles.header}>
        <PageHeader title="Albums" description={`${albums.length} series`} />
      </div>
      <AlbumList albums={albums} />
    </Section>
  );
};

export default Albums;

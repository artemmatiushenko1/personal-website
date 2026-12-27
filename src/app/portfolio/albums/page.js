import { ViewTransition } from 'react';
import Link from 'next/link';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { getAlbums } from 'lib/albums';
import { getFirestoreRecords } from 'lib/api';
import { getCoverTransitionName, getThumbnailUrl } from 'src/utils';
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
  const albums = getAlbums(await getFirestoreRecords('artworks'));

  return (
    <Section className={styles.section}>
      <div className={styles.header}>
        <PageHeader title="Albums" description={`${albums.length} series`} />
      </div>
      <ul className={styles.albums}>
        {albums.map(({ slug, name, cover, photos }) => (
          // The id is where the link back from the album scrolls to
          <li key={slug} id={slug} className={styles.albumItem}>
            <Link href={`/portfolio/albums/${slug}`} className={styles.album}>
              <ViewTransition
                name={getCoverTransitionName(slug)}
                share="album-cover"
                default="none"
              >
                <span className={styles.cover}>
                  <img src={getThumbnailUrl(cover.imgUrl)} alt="" />
                </span>
              </ViewTransition>
              <span className={styles.albumName}>{name}</span>
              <span className={styles.albumCount}>
                {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Albums;

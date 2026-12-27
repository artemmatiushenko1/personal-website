import { notFound } from 'next/navigation';
import { BackLink } from 'components/back-link';
import { PageHeader } from 'components/page-header';
import { PhotoGrid } from 'components/photo-grid';
import { Section } from 'components/section';
import { albumSlugs, getAlbums } from 'lib/albums';
import { getFirestoreRecords } from 'lib/api';
import {
  getCoverTransitionName,
  getImageKitUrl,
  getPhotosSummary,
} from 'src/utils';
import styles from 'styles/pages/Portfolio.module.css';
import { createMetadata } from 'utils/createMetadata';

// Only the albums that exist, so any other address is a 404
export const dynamicParams = false;

export const generateStaticParams = () => albumSlugs.map((slug) => ({ slug }));

const getAlbum = async (params) => {
  const { slug } = await params;
  const albums = getAlbums(await getFirestoreRecords('artworks'));

  return albums.find((album) => album.slug === slug);
};

export const generateMetadata = async ({ params }) => {
  const album = await getAlbum(params);
  if (!album) {
    return {};
  }

  return createMetadata({
    title: `${album.name} - Artem Matiushenko`,
    description: `“${album.name}”, a photo series by Artem Matiushenko`,
    keywords: `Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, photo series, ${album.name}`,
    path: `/portfolio/albums/${album.slug}`,
    image: getImageKitUrl(album.cover.imgUrl, { width: 1200, quality: 80 }),
  });
};

const Album = async ({ params }) => {
  const album = await getAlbum(params);
  if (!album) {
    notFound();
  }

  return (
    <Section className={styles.section}>
      <div className={styles.header}>
        <BackLink href={`/portfolio/albums#${album.slug}`}>Albums</BackLink>
        <PageHeader
          title={album.name}
          description={getPhotosSummary(album.photos)}
        />
      </div>
      <PhotoGrid
        photos={album.photos}
        coverId={album.cover.id}
        coverTransitionName={getCoverTransitionName(album.slug)}
      />
    </Section>
  );
};

export default Album;

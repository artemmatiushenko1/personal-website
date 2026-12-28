import { notFound } from 'next/navigation';
import { AlbumBanner } from 'components/album-banner';
import { PhotoGrid } from 'components/photo-grid';
import { Section } from 'components/section';
import { getAlbums } from 'lib/albums';
import { getImageKitUrl } from 'src/utils';
import { createMetadata } from 'utils/createMetadata';

// Only the albums that exist, so any other address is a 404
export const dynamicParams = false;

export const generateStaticParams = async () => {
  const albums = await getAlbums();

  return albums.map(({ slug }) => ({ slug }));
};

const getAlbum = async (params) => {
  const { slug } = await params;
  const albums = await getAlbums();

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
    <Section>
      <AlbumBanner album={album} />
      <PhotoGrid photos={album.photos} />
    </Section>
  );
};

export default Album;

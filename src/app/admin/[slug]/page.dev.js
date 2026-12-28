import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { BackLink } from 'components/back-link';
import Container from 'components/container';
import { Section } from 'components/section';
import { readAlbums, readPhotos } from 'lib/adminStore';
import AlbumEditor from '../AlbumEditor';
import { isLocalRequest } from '../isLocalRequest';
import styles from '../Admin.module.css';

export const metadata = { title: 'Admin', robots: { index: false } };

const AdminAlbum = async ({ params }) => {
  if (!isLocalRequest(await headers())) {
    notFound();
  }

  const { slug } = await params;
  const [albums, photos] = await Promise.all([readAlbums(), readPhotos()]);
  const album = albums.find((item) => item.slug === slug);
  if (!album) {
    notFound();
  }

  const photosById = new Map(photos.map((photo) => [photo.id, photo]));

  return (
    <Section className={styles.section}>
      <Container>
        <BackLink href="/admin">All albums</BackLink>
        <AlbumEditor
          slug={slug}
          name={album.name}
          coverId={album.cover}
          photos={album.photos.map((id) => photosById.get(id)).filter(Boolean)}
          canUpload={Boolean(process.env.IMAGEKIT_PRIVATE_KEY)}
        />
      </Container>
    </Section>
  );
};

export default AdminAlbum;

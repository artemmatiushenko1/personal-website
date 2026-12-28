import { headers } from 'next/headers';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Container from 'components/container';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { readAlbums, readPhotos } from 'lib/adminStore';
import { hasAdminKey } from 'src/config/firebaseAdmin';
import { getThumbnailUrl } from 'src/utils';
import CreateAlbumForm from './CreateAlbumForm';
import { isLocalRequest } from './isLocalRequest';
import styles from './Admin.module.css';

export const metadata = { title: 'Admin', robots: { index: false } };

const Admin = async () => {
  if (!isLocalRequest(await headers())) {
    notFound();
  }

  const [albums, photos] = await Promise.all([readAlbums(), readPhotos()]);
  const photosById = new Map(photos.map((photo) => [photo.id, photo]));

  return (
    <Section className={styles.section}>
      <Container>
        <PageHeader
          title="Admin"
          description={
            hasAdminKey()
              ? 'Changes are saved in Firestore. Deploy the site again to publish them.'
              : 'To save changes, add firestore-key.json to the project folder.'
          }
        />
        <CreateAlbumForm />
        <ul className={styles.albums}>
          {albums.map(({ slug, name, cover, photos: ids }) => {
            const coverPhoto = photosById.get(cover ?? ids[0]);

            return (
              <li key={slug}>
                <Link href={`/admin/${slug}`} className={styles.album}>
                  <span className={styles.cover}>
                    {coverPhoto && (
                      <img src={getThumbnailUrl(coverPhoto.imgUrl, 400)} alt="" />
                    )}
                  </span>
                  <span className={styles.albumName}>{name}</span>
                  <span className={styles.muted}>
                    {ids.length === 0
                      ? 'Empty, not shown on the site'
                      : `${ids.length} ${ids.length === 1 ? 'photo' : 'photos'}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
};

export default Admin;

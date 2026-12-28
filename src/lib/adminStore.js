import 'server-only';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from 'src/config/firebaseAdmin';
import { getAlbumRecords, getPhotos } from './photos';

const albumsRef = () => getAdminDb().collection('albums');
const photosRef = () => getAdminDb().collection('artworks');

export const readAlbums = getAlbumRecords;
export const readPhotos = getPhotos;

/** Runs `change` on the latest version of an album, and saves what it returns */
const updateAlbum = (slug, change) =>
  getAdminDb().runTransaction(async (transaction) => {
    const ref = albumsRef().doc(slug);
    const album = await transaction.get(ref);
    if (!album.exists) {
      throw new Error('This album no longer exists');
    }

    transaction.update(ref, change(album.data()));
  });

// The cover moves to the first photo that is left
const withoutPhoto = (id) => (album) => {
  const photos = album.photos.filter((photoId) => photoId !== id);

  return {
    photos,
    cover: album.cover === id ? (photos[0] ?? null) : album.cover,
  };
};

/** Adds an empty album after the others */
export const addAlbum = async (slug, name) => {
  const albums = await readAlbums();
  const order = Math.max(-1, ...albums.map((album) => album.order)) + 1;

  // Unlike `set`, `create` never replaces an existing document
  await albumsRef().doc(slug).create({ name, cover: null, photos: [], order });
};

export const renameAlbum = (slug, name) => updateAlbum(slug, () => ({ name }));

export const setAlbumCover = (slug, id) =>
  updateAlbum(slug, () => ({ cover: id }));

export const removePhotoFromAlbum = (slug, id) =>
  updateAlbum(slug, withoutPhoto(id));

export const deleteAlbum = (slug) => albumsRef().doc(slug).delete();

/** Saves a new photo and adds it to the end of an album, or does neither */
export const addPhotoToAlbum = (slug, id, photo) =>
  getAdminDb().runTransaction(async (transaction) => {
    const albumRef = albumsRef().doc(slug);
    const album = await transaction.get(albumRef);
    if (!album.exists) {
      throw new Error('This album no longer exists');
    }

    transaction.create(photosRef().doc(id), photo);
    transaction.update(albumRef, {
      photos: FieldValue.arrayUnion(id),
      cover: album.data().cover ?? id,
    });
  });

export const readPhoto = async (id) => {
  const photo = await photosRef().doc(id).get();
  if (!photo.exists) {
    throw new Error('This photo no longer exists');
  }

  return photo.data();
};

export const isFileUsed = async (imgUrl) => {
  const photos = await photosRef()
    .where('imgUrl', '==', imgUrl)
    .limit(1)
    .get();

  return !photos.empty;
};

/** Deletes a photo and takes it out of every album */
export const deletePhoto = (id) =>
  getAdminDb().runTransaction(async (transaction) => {
    const albums = await transaction.get(
      albumsRef().where('photos', 'array-contains', id)
    );

    albums.forEach((album) =>
      transaction.update(album.ref, withoutPhoto(id)(album.data()))
    );
    transaction.delete(photosRef().doc(id));
  });

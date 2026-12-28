import 'server-only';
import { sortByDate } from 'utils/sortByDate';
import { getFirestoreRecords } from './api';
import { withDevCache } from './devCache';

const getRecords = (collectionName) =>
  withDevCache(collectionName, () => getFirestoreRecords(collectionName));

/** Every photo of the portfolio, newest first */
export const getPhotos = async () =>
  sortByDate(await getRecords('artworks'));

/**
 * Albums as they are saved, in the order they are shown. Their `photos` and
 * `cover` are photo ids, and the document id is the album's address.
 */
export const getAlbumRecords = async () => {
  const albums = await getRecords('albums');

  return albums
    .map(({ id, ...album }) => ({ ...album, slug: id }))
    .sort((a, b) => a.order - b.order);
};

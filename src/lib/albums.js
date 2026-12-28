import 'server-only';
import { getAlbumRecords, getPhotos } from './photos';

/**
 * The albums with their photos in place of the photo ids. Photos keep the
 * order of the album, and one photo can be in several albums. Ids that no
 * longer exist are skipped, and so are albums left without photos.
 */
export const getAlbums = async () => {
  const [albums, photos] = await Promise.all([getAlbumRecords(), getPhotos()]);
  const photosById = new Map(photos.map((photo) => [photo.id, photo]));

  return albums
    .map((album) => {
      const albumPhotos = album.photos
        .map((id) => photosById.get(id))
        .filter(Boolean);

      return {
        ...album,
        photos: albumPhotos,
        cover: photosById.get(album.cover) ?? albumPhotos[0],
      };
    })
    .filter((album) => album.photos.length > 0);
};

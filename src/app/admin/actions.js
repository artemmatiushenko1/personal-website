'use server';

import { refresh } from 'next/cache';
import { headers } from 'next/headers';
import * as store from 'lib/adminStore';
import { clearDevCache } from 'lib/devCache';
import { deleteFile, findFileId, uploadPhoto } from 'lib/imagekit';
import { readCameraDetails } from 'lib/readCameraDetails';
import { isLocalRequest } from './isLocalRequest';

const toSlug = (text) =>
  text
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// For example "autumn-2" when "autumn" is taken. Names without latin letters
// give an empty slug, so those are called by the fallback.
const getFreeSlug = (text, fallback, taken) => {
  const slug = toSlug(text) || fallback;
  let freeSlug = slug;
  for (let i = 2; taken.includes(freeSlug); i += 1) {
    freeSlug = `${slug}-${i}`;
  }

  return freeSlug;
};

const requireText = (value, message) => {
  const text = String(value ?? '').trim();
  if (!text) {
    throw new Error(message);
  }

  return text;
};

/**
 * Errors are returned rather than thrown, so the page can show them.
 * `refresh` renders the page again, with the cache cleared so that it reads the
 * database.
 */
const run = async (action) => {
  try {
    if (!isLocalRequest(await headers())) {
      throw new Error('Only available at localhost while developing');
    }

    const result = await action();
    refresh();

    // Other results, such as what Firestore returns, stay on the server
    return { slug: result?.slug };
  } catch (err) {
    return { error: err.message };
  } finally {
    // Also after errors, because part of the change may have been saved
    clearDevCache();
  }
};

export const createAlbum = async (rawName) =>
  run(async () => {
    const name = requireText(rawName, 'Give the album a name');
    const albums = await store.readAlbums();
    const slug = getFreeSlug(
      name,
      'album',
      albums.map((album) => album.slug)
    );
    await store.addAlbum(slug, name);

    return { slug };
  });

// The slug stays, so links to the album keep working
export const renameAlbum = async (slug, rawName) =>
  run(async () => {
    const name = requireText(rawName, 'Give the album a name');
    await store.renameAlbum(slug, name);
  });

export const deleteAlbum = async (slug) => run(() => store.deleteAlbum(slug));

export const setCover = async (slug, id) =>
  run(() => store.setAlbumCover(slug, id));

export const removeFromAlbum = async (slug, id) =>
  run(() => store.removePhotoFromAlbum(slug, id));

export const addPhoto = async (slug, formData) =>
  run(async () => {
    const file = formData.get('file');
    const name = requireText(formData.get('name'), 'Give the photo a title');
    const date = new Date(`${formData.get('date')}T12:00:00.000Z`);
    if (Number.isNaN(date.getTime())) {
      throw new Error('Choose the date of the photo');
    }

    // Checked before the upload, so no file is left without an album
    const [albums, photos] = await Promise.all([
      store.readAlbums(),
      store.readPhotos(),
    ]);
    if (!albums.some((album) => album.slug === slug)) {
      throw new Error('This album no longer exists');
    }

    const id = getFreeSlug(
      name,
      'photo',
      photos.map((photo) => photo.id)
    );
    // From the original, because the uploaded file has no metadata
    const cameraDetails = await readCameraDetails(
      Buffer.from(await file.arrayBuffer())
    );
    const { imgUrl, fileId } = await uploadPhoto(file, id);

    const createdAt = date.toISOString();
    await store.addPhotoToAlbum(slug, id, {
      name,
      year: createdAt.slice(0, 4),
      createdAt,
      imgUrl,
      fileId,
      ...(cameraDetails && { cameraDetails }),
    });
  });

/**
 * Deletes a photo and its file in ImageKit. The file goes last, because it
 * can't be restored: if the database fails, the photo is still complete.
 */
export const deletePhoto = async (id) =>
  run(async () => {
    const photo = await store.readPhoto(id);
    // Also shows that ImageKit can be reached before anything is deleted
    const fileId = photo.fileId ?? (await findFileId(photo.imgUrl));

    await store.deletePhoto(id);
    // The photo is gone from here on, even if deleting the file fails
    refresh();

    if (!fileId) {
      return;
    }

    try {
      if (!(await store.isFileUsed(photo.imgUrl))) {
        await deleteFile(fileId);
      }
    } catch (err) {
      throw new Error(
        `The photo was deleted, but its file is still in ImageKit. ${err.message}`
      );
    }
  });

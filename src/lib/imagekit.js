import 'server-only';
import sharp from 'sharp';

const UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';
const FILES_URL = 'https://api.imagekit.io/v1/files';
const IMAGEKIT_HOST = 'ik.imagekit.io';

// The size of the photos that are already in the portfolio
const MAX_SIZE = 2400;

const getAuthHeaders = () => {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('Add IMAGEKIT_PRIVATE_KEY to the .env file first');
  }

  return {
    Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`,
  };
};

const toError = (response, result) =>
  new Error(`ImageKit: ${result?.message ?? `error ${response.status}`}`);

/**
 * Uploads a photo to ImageKit and returns its address and file id.
 * It is made smaller first, which also removes the metadata that cameras and
 * phones add, such as the place where the photo was taken.
 */
export const uploadPhoto = async (file, name) => {
  const authHeaders = getAuthHeaders();

  let photo;
  try {
    photo = await sharp(Buffer.from(await file.arrayBuffer()))
      // Applies the rotation stored in the metadata before it is removed
      .rotate()
      .resize(MAX_SIZE, MAX_SIZE, { fit: 'inside', withoutEnlargement: true })
      .keepIccProfile()
      .jpeg({ quality: 92 })
      .toBuffer();
  } catch {
    throw new Error(`“${file.name}” is not a photo that can be read`);
  }

  const body = new FormData();
  body.append('file', new Blob([photo], { type: 'image/jpeg' }), `${name}.jpg`);
  body.append('fileName', `${name}.jpg`);
  // Adds a random ending, so an existing file is never replaced
  body.append('useUniqueFileName', 'true');

  const response = await fetch(UPLOAD_URL, {
    method: 'POST',
    headers: authHeaders,
    body,
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.url) {
    throw toError(response, result);
  }

  return { imgUrl: result.url, fileId: result.fileId };
};

/**
 * Finds the file id of a photo by its address, for photos that were saved
 * without one. Returns null when the file is not in ImageKit.
 */
export const findFileId = async (imgUrl) => {
  const url = URL.canParse(imgUrl) ? new URL(imgUrl) : null;
  if (url?.hostname !== IMAGEKIT_HOST) {
    return null;
  }

  // The first part of the address is the account, the rest is the file's path
  const [, , ...parts] = decodeURIComponent(url.pathname).split('/');
  const filePath = `/${parts.join('/')}`;
  const query = new URLSearchParams({
    path: `/${parts.slice(0, -1).join('/')}`,
    searchQuery: `name = ${JSON.stringify(parts.at(-1))}`,
  });

  const response = await fetch(`${FILES_URL}?${query}`, {
    headers: getAuthHeaders(),
    cache: 'no-store',
  });
  const files = await response.json().catch(() => null);
  if (!response.ok || !Array.isArray(files)) {
    throw toError(response, files);
  }

  return files.find((file) => file.filePath === filePath)?.fileId ?? null;
};

/** Deletes a file for good. A file that is already gone is not an error. */
export const deleteFile = async (fileId) => {
  const response = await fetch(
    `${FILES_URL}/${encodeURIComponent(fileId)}`,
    { method: 'DELETE', headers: getAuthHeaders() }
  );

  if (!response.ok && response.status !== 404) {
    throw toError(response, await response.json().catch(() => null));
  }
};

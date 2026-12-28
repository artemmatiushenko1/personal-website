import 'server-only';
import sharp from 'sharp';

const UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload';

// The size of the photos that are already in the portfolio
const MAX_SIZE = 2400;

/**
 * Uploads a photo to ImageKit and returns its address.
 * It is made smaller first, which also removes the metadata that cameras and
 * phones add, such as the place where the photo was taken.
 */
export const uploadPhoto = async (file, name) => {
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!privateKey) {
    throw new Error('Add IMAGEKIT_PRIVATE_KEY to the .env file first');
  }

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
    headers: {
      Authorization: `Basic ${Buffer.from(`${privateKey}:`).toString('base64')}`,
    },
    body,
  });
  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.url) {
    throw new Error(
      `ImageKit: ${result.message ?? `error ${response.status}`}`
    );
  }

  return result.url;
};

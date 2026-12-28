import 'server-only';
import readExif from 'exif-reader';
import sharp from 'sharp';

// Some cameras fill the unused end of a text with zero characters
const cleanText = (value) =>
  typeof value === 'string' ? value.replace(/\0/g, '').trim() : '';

const isPositive = (value) => Number.isFinite(value) && value > 0;

// The model often starts with the brand already, as in "Canon EOS R6" or
// "NIKON Z 6", where the brand is written as "NIKON CORPORATION"
const getCameraName = (make, model) => {
  const [brand] = make.split(' ');

  return model.toLowerCase().startsWith(brand.toLowerCase())
    ? model
    : `${brand} ${model}`;
};

/**
 * Reads how a photo was taken: camera, lens, aperture (f-number), exposureTime
 * (in seconds) and iso. Details the file does not have are left out. Nothing
 * else is read, so the location never leaves the original file.
 *
 * @returns the details, or null if the file has none of them
 */
export const readCameraDetails = async (buffer) => {
  let exif;
  try {
    const metadata = await sharp(buffer).metadata();
    exif = metadata.exif && readExif(metadata.exif);
  } catch {
    // Damaged details are no reason to refuse the photo
    return null;
  }
  if (!exif) {
    return null;
  }

  const { Image = {}, Photo = {} } = exif;
  const model = cleanText(Image.Model);
  const lens = cleanText(Photo.LensModel);
  // Can be a list when the camera saves several values
  const [iso] = [Photo.ISOSpeedRatings].flat();

  const details = {
    ...(model && { camera: getCameraName(cleanText(Image.Make), model) }),
    ...(lens && { lens }),
    ...(isPositive(Photo.FNumber) && { aperture: Photo.FNumber }),
    ...(isPositive(Photo.ExposureTime) && { exposureTime: Photo.ExposureTime }),
    ...(isPositive(iso) && { iso }),
  };

  return Object.keys(details).length > 0 ? details : null;
};

import { getImageKitUrl } from './getImageKitUrl';

/** A photo as shown in the grid and on album covers */
export const getThumbnailUrl = (imgUrl, width = 800) =>
  getImageKitUrl(imgUrl, { width, quality: 80, format: 'auto' });

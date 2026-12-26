const IMAGEKIT_HOST = 'ik.imagekit.io';

/**
 * Append ImageKit transformation parameters to ik.imagekit.io URLs.
 * Non-ImageKit URLs (e.g. legacy Firebase URLs or local paths) are returned unchanged.
 */
export const getImageKitUrl = (url, transforms = {}) => {
  if (!url) return url;

  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }

  if (parsed.hostname !== IMAGEKIT_HOST) {
    return url;
  }

  const params = [];
  if (transforms.width) params.push(`w-${transforms.width}`);
  if (transforms.height) params.push(`h-${transforms.height}`);
  if (transforms.quality) params.push(`q-${transforms.quality}`);
  if (transforms.format) params.push(`f-${transforms.format}`);

  if (params.length === 0) return url;

  const tr = `tr=${params.join(',')}`;
  parsed.searchParams.delete('tr');
  const existing = parsed.searchParams.toString();
  parsed.search = existing ? `${existing}&${tr}` : tr;

  return parsed.toString();
};

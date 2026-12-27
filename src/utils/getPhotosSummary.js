// For example "48 photos, 2018–2026"
export const getPhotosSummary = (photos) => {
  if (photos.length === 0) {
    return null;
  }

  const count = `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`;
  const years = photos.map(({ year }) => Number(year)).filter(Boolean);
  if (years.length === 0) {
    return count;
  }

  const first = Math.min(...years);
  const last = Math.max(...years);

  return `${count}, ${first === last ? first : `${first}–${last}`}`;
};

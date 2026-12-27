/**
 * The portfolio albums, in the order they are shown.
 * `photos` and `cover` are document ids from the "artworks" collection. Photos
 * keep the order of the list, and one photo can be in several albums.
 */
const ALBUMS = [
  {
    slug: 'hidden-faces',
    name: 'Hidden Faces',
    cover: 'potato',
    photos: [
      'carrot-portrait',
      'burdocks',
      'lilac-portrait',
      'tomatoes',
      'apples',
      'forest',
      'spring',
      'potato',
      'fix',
      'kind',
      'annoyed',
      'clouds-in-glasses',
      'yellow-flower',
    ],
  },
  {
    slug: 'night-light',
    name: 'Night Light',
    cover: 'path-of-light',
    photos: [
      'spotlight',
      'path-of-light',
      'night-magic',
      'circle-of-light',
      'snowy-night',
      'night-sky',
    ],
  },
  {
    slug: 'strange-stories',
    name: 'Strange Stories',
    cover: 'home',
    photos: [
      'home',
      'reflection',
      'clouds',
      'rabbit-in-the-field',
      'ghost-in-the-corn',
      'hands-inside-body',
      'first-frost',
      'moonlit-forest',
      'burned-out',
      'eggs',
      'lemon-rain',
      'bath',
    ],
  },
  {
    slug: 'autumn',
    name: 'Autumn',
    cover: 'autumn-from-above',
    photos: [
      'autumn-embrace',
      'autumn-street',
      'autumn-deer',
      'autumn-from-above',
      'autumn-turns-to-winter',
      'autumn-bike-ride',
      'autumn-leaves',
      'autumn-trees',
    ],
  },
  {
    slug: 'in-hand',
    name: 'In Hand',
    cover: 'cherry-heart',
    photos: [
      'pink-tulips',
      'hands-and-butterflies',
      'ice-cold-raspberry-drink',
      'cherry-heart',
      'donuts',
      'tulip-in-hand',
      'lemonade-splash',
      'coffee-splash',
      'christmas',
    ],
  },
  {
    slug: 'golden-hour',
    name: 'Golden Hour',
    cover: 'red-dress-at-sunset',
    photos: [
      'magical-sunset',
      'hands-and-butterflies',
      'leap-into-spring',
      'magic',
      'red-dress-at-sunset',
      'sunset',
      'sunset-silhouette',
    ],
  },
  {
    slug: 'holidays',
    name: 'Holidays',
    cover: 'christmas-cookies',
    photos: [
      'easter',
      'gingerbread-cookies',
      'christmas-cookies',
      'easter-bunny',
      'gingerbread-house',
      'christmas',
      'kind',
    ],
  },
  {
    slug: 'portraits',
    name: 'Portraits',
    cover: 'golden-leaves-portrait',
    photos: [
      'peony-portrait',
      'lips-with-blackberry',
      'blossom-portrait',
      'flakes',
      'golden-leaves-portrait',
      'sunflower-field',
      'eyes',
      'valery',
    ],
  },
];

export const albumSlugs = ALBUMS.map(({ slug }) => slug);

/**
 * Replaces photo ids with the photos themselves. Ids that no longer exist are
 * skipped, and so are albums left without photos.
 */
export const getAlbums = (artworks) => {
  const artworksById = new Map(artworks.map((artwork) => [artwork.id, artwork]));

  return ALBUMS.map((album) => {
    const photos = album.photos
      .map((id) => artworksById.get(id))
      .filter(Boolean);

    return {
      ...album,
      photos,
      cover: artworksById.get(album.cover) ?? photos[0],
    };
  }).filter(({ photos }) => photos.length > 0);
};

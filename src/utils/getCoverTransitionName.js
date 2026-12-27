/**
 * Shared by an album's cover and the same photo inside the album, so the
 * browser moves one into the other. Named after the album rather than the
 * photo, because a photo can be in several albums.
 */
export const getCoverTransitionName = (slug) => `album-cover-${slug}`;

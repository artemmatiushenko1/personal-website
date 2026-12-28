'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AlbumDialog } from 'components/album-dialog';
import { getThumbnailUrl } from 'utils/getThumbnailUrl';
import styles from './AlbumList.module.css';

const getAlbumPath = (slug) => `/portfolio/albums/${slug}`;

/**
 * The covers of all albums. An album opens in a dialog on top of them, but
 * still gets its own address, so Back closes it and the link can be shared.
 * Loading that address opens the album as a page.
 */
const AlbumList = ({ albums }) => {
  const pathname = usePathname();
  const linksRef = useRef({});

  const openSlug =
    albums.find(({ slug }) => pathname === getAlbumPath(slug))?.slug ?? null;
  // Stays set while the closing album shrinks back into its cover
  const [shownSlug, setShownSlug] = useState(openSlug);
  // An album that is there from the start has nothing to grow out of
  const [isInstant, setIsInstant] = useState(openSlug !== null);
  if (openSlug && openSlug !== shownSlug) {
    setShownSlug(openSlug);
  }
  const shownAlbum = albums.find(({ slug }) => slug === shownSlug);

  const onClosed = () => {
    setShownSlug(null);
    setIsInstant(false);
    // The links can't be focused until the list is active again
    requestAnimationFrame(() =>
      linksRef.current[shownSlug]?.focus({ preventScroll: true })
    );
  };

  return (
    <>
      <ul className={styles.albums} inert={openSlug !== null}>
        {albums.map(({ slug, name, cover, photos }) => (
          // The id is where the link back from the album's page scrolls to
          <li key={slug} id={slug} className={styles.item}>
            <Link
              ref={(link) => {
                linksRef.current[slug] = link;
              }}
              href={getAlbumPath(slug)}
              // Its photos are already here
              prefetch={false}
              className={styles.album}
              onNavigate={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', getAlbumPath(slug));
              }}
            >
              <span className={styles.cover}>
                <img src={getThumbnailUrl(cover.imgUrl)} alt="" />
              </span>
              <span className={styles.name}>{name}</span>
              <span className={styles.count}>
                {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {shownAlbum && (
        <AlbumDialog
          key={shownSlug}
          album={shownAlbum}
          isOpen={openSlug === shownSlug}
          isInstant={isInstant}
          getCoverImage={() => linksRef.current[shownSlug].querySelector('img')}
          onClosed={onClosed}
        />
      )}
    </>
  );
};

export default AlbumList;

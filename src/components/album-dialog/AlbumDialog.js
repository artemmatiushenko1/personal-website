'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { AlbumBanner } from 'components/album-banner';
import { PhotoGrid } from 'components/photo-grid';
import { easeIosCss } from 'styles/animations/easings';
import { getAlbumFrames } from './getAlbumFrames';
import styles from './AlbumDialog.module.css';

const OPEN_DURATION = 500;
const CLOSE_DURATION = 400;

// The browser goes back to the list, and the new address closes the dialog
const goBack = () => window.history.back();

/**
 * An album over the whole page, growing out of its cover in the list.
 *
 * @param isInstant - opens without the animation
 * @param getCoverImage - returns the image of the cover in the list
 * @param onClosed - called once the album is back in its cover
 */
const AlbumDialog = ({
  album,
  isOpen,
  isInstant,
  getCoverImage,
  onClosed,
}) => {
  const [isLargeLoaded, setIsLargeLoaded] = useState(false);
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef(null);
  const coverRef = useRef(null);
  const infoRef = useRef(null);
  const gridRef = useRef(null);
  const animationsRef = useRef([]);
  const wasOpenRef = useRef(null);

  const animate = () => {
    const dialog = dialogRef.current;
    const duration = isOpen ? OPEN_DURATION : CLOSE_DURATION;

    if (reducedMotion) {
      const frames = [{ opacity: 0 }, { opacity: 1 }];
      return [
        dialog.animate(isOpen ? frames : frames.reverse(), {
          duration: 200,
          fill: 'both',
        }),
      ];
    }

    const elements = {
      dialog,
      cover: coverRef.current,
      photo: coverRef.current.firstElementChild,
      info: infoRef.current,
      grid: gridRef.current,
    };
    const frames = getAlbumFrames(elements, getCoverImage());

    return Object.entries(frames).map(([key, { closed, open }]) =>
      elements[key].animate(isOpen ? [closed, open] : [open, closed], {
        duration,
        easing: easeIosCss,
        fill: 'both',
      })
    );
  };

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const isFirst = wasOpenRef.current === null;
    // In development React runs effects twice, which would start it again
    if (wasOpenRef.current === isOpen) {
      return;
    }
    wasOpenRef.current = isOpen;

    if (isFirst) {
      dialog.focus({ preventScroll: true });
      if (isInstant) {
        return;
      }
    }

    // With a photo open on top there is nothing to see of the animation
    if (!isOpen && dialog.querySelector('dialog')) {
      onClosed();
      return;
    }

    dialog.style.overflow = isOpen ? '' : 'hidden';

    if (animationsRef.current.length > 0) {
      // Changed halfway, so it turns around where it is
      animationsRef.current.forEach((animation) => animation.reverse());
      return;
    }

    const animations = animate();
    animationsRef.current = animations;
    // Waits for the last turn, if there are any
    Promise.all(animations.map(({ finished }) => finished)).then(() => {
      if (wasOpenRef.current) {
        animations.forEach((animation) => animation.cancel());
        animationsRef.current = [];
      } else {
        onClosed();
      }
    });
    // Only when it opens or closes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const onKeyDown = (e) => {
      // An open photo closes first
      if (e.key === 'Escape' && !dialogRef.current.querySelector('dialog')) {
        goBack();
      }
    };

    const { title } = document;
    document.title = `${album.name} - Artem Matiushenko`;
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.title = title;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, album.name]);

  return (
    // Not modal, so the menu and the tab bar stay usable above it
    <dialog
      ref={dialogRef}
      open
      tabIndex={-1}
      className={styles.dialog}
      aria-label={album.name}
    >
      <div className={styles.content}>
        <AlbumBanner
          album={album}
          coverRef={coverRef}
          infoRef={infoRef}
          isLargeHidden={!isLargeLoaded}
          onLargeLoad={() => setIsLargeLoaded(true)}
          onBack={(e) => {
            e.preventDefault();
            goBack();
          }}
        />
        <div ref={gridRef}>
          <PhotoGrid photos={album.photos} />
        </div>
      </div>
    </dialog>
  );
};

export default AlbumDialog;

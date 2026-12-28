'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { easeIosCss } from 'styles/animations/easings';
import { formatCameraDetails } from 'utils/formatCameraDetails';
import { formatDate } from 'utils/formatDate';
import { getImageKitUrl } from 'utils/getImageKitUrl';
import Slide from './Slide';
import { getTileFrame, RESTING_FRAME } from './getTileFrame';
import styles from './PhotoViewer.module.css';

const OPEN_DURATION = 450;
const CLOSE_DURATION = 350;

// How far (px) or how fast (px/ms) a photo is pulled down to close it
const PULL_DISTANCE = 100;
const PULL_VELOCITY = 0.4;

const PAGE_SCROLL_KEYS = [
  ' ',
  'ArrowUp',
  'ArrowDown',
  'PageUp',
  'PageDown',
  'Home',
  'End',
];

const PhotoViewer = ({ photos, initialIndex, getTile, onClosed }) => {
  const [index, setIndex] = useState(initialIndex);
  const [isVisible, setIsVisible] = useState(false);
  const [isQuiet, setIsQuiet] = useState(false);
  const reducedMotion = useReducedMotion();

  const dialogRef = useRef(null);
  const backdropRef = useRef(null);
  const trackRef = useRef(null);
  const stripRef = useRef(null);
  const gestureRef = useRef(null);
  const isClosingRef = useRef(false);

  const getImage = (i) => trackRef.current.children[i].querySelector('img');

  // Opens the dialog and grows the photo out of its tile
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const track = trackRef.current;

    dialog.showModal();
    track.scrollTo({
      left: initialIndex * track.clientWidth,
      behavior: 'instant',
    });
    setIsVisible(true);

    const image = getImage(initialIndex);
    const tile = getTile(initialIndex);
    const animation =
      reducedMotion || !tile
        ? image.animate([{ opacity: 0 }, { opacity: 1 }], 200)
        : image.animate([getTileFrame(image, tile), RESTING_FRAME], {
            duration: OPEN_DURATION,
            easing: easeIosCss,
          });

    return () => {
      animation.cancel();
      dialog.close();
    };
    // Only for the photo it was opened with
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keeps the page behind from scrolling. Hiding its overflow would do that too,
  // but the page would shift as the scrollbar goes and comes back.
  // React's own wheel listener is passive, so it could not prevent this.
  useEffect(() => {
    const dialog = dialogRef.current;
    const onWheel = (e) => {
      const isVertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
      // With ctrlKey it is a pinch to zoom
      if (isVertical && !e.ctrlKey) {
        e.preventDefault();
      }
    };

    dialog.addEventListener('wheel', onWheel, { passive: false });
    return () => dialog.removeEventListener('wheel', onWheel);
  }, []);

  // The open photo leaves an empty place in the grid
  useLayoutEffect(() => {
    const tile = getTile(index);
    if (!tile) {
      return undefined;
    }

    tile.style.visibility = 'hidden';
    return () => {
      tile.style.visibility = '';
    };
  }, [index, getTile]);

  // Keeps the current thumbnail in the middle of the strip
  useLayoutEffect(() => {
    const strip = stripRef.current;
    const thumbnail = strip.children[index];
    strip.scrollTo({
      left:
        thumbnail.offsetLeft +
        thumbnail.offsetWidth / 2 -
        strip.clientWidth / 2,
      behavior: 'instant',
    });
  }, [index]);

  // Resizing changes the slide width, so the track has to be lined up again
  useEffect(() => {
    const onResize = () => {
      const track = trackRef.current;
      track.scrollTo({ left: index * track.clientWidth, behavior: 'instant' });
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [index]);

  const goTo = (nextIndex) => {
    if (isClosingRef.current || !photos[nextIndex]) {
      return;
    }

    const track = trackRef.current;
    track.scrollTo({
      left: nextIndex * track.clientWidth,
      behavior: 'instant',
    });
    setIndex(nextIndex);
  };

  // Shrinks the photo back into its tile, from wherever it is now
  const close = async () => {
    if (isClosingRef.current) {
      return;
    }
    isClosingRef.current = true;

    const image = getImage(index);
    const tile = getTile(index);
    const { top, bottom } = tile.getBoundingClientRect();
    if (top < 70 || bottom > window.innerHeight - 80) {
      tile.scrollIntoView({ block: 'center', behavior: 'instant' });
    }

    const { transform, clipPath } = getComputedStyle(image);
    const currentFrame = {
      transform: transform === 'none' ? RESTING_FRAME.transform : transform,
      clipPath: clipPath === 'none' ? RESTING_FRAME.clipPath : clipPath,
    };

    setIsVisible(false);
    backdropRef.current.style.opacity = '';

    const animation = reducedMotion
      ? image.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 150,
          fill: 'forwards',
        })
      : image.animate([currentFrame, getTileFrame(image, tile)], {
          duration: CLOSE_DURATION,
          easing: easeIosCss,
          fill: 'forwards',
        });

    // Rejects when the page is left before the photo has landed
    await animation.finished.catch(() => {});
    tile.style.visibility = '';
    onClosed();
    // The dialog gives focus back to the tile it was opened from, so wait for it
    requestAnimationFrame(() => tile.focus({ preventScroll: true }));
  };

  const onTrackScroll = ({ currentTarget: track }) => {
    if (isClosingRef.current) {
      return;
    }

    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    if (photos[nextIndex]) {
      setIndex(nextIndex);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(index + (e.key === 'ArrowRight' ? 1 : -1));
      return;
    }

    // Space still has to press the focused button
    const isPressingButton = e.key === ' ' && e.target.closest('button');
    if (PAGE_SCROLL_KEYS.includes(e.key) && !isPressingButton) {
      e.preventDefault();
    }
  };

  const onPointerDown = (e) => {
    if (e.isPrimary && e.button === 0 && !isClosingRef.current) {
      gestureRef.current = {
        x: e.clientX,
        y: e.clientY,
        time: e.timeStamp,
        isPull: false,
      };
    }
  };

  const onPointerMove = (e) => {
    const gesture = gestureRef.current;
    if (!gesture || !e.isPrimary) {
      return;
    }

    const x = e.clientX - gesture.x;
    const y = e.clientY - gesture.y;
    if (!gesture.isPull && y > 8 && y > Math.abs(x)) {
      gesture.isPull = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    // Set directly, because rendering on every move would lag behind the finger
    if (gesture.isPull) {
      const distance = Math.max(0, y);
      const progress = Math.min(distance / window.innerHeight, 1);
      getImage(index).style.transform =
        `translate(${x}px, ${distance}px) scale(${1 - progress * 0.4})`;
      backdropRef.current.style.opacity = 1 - progress * 1.5;
    }
  };

  const onPointerEnd = (e) => {
    const gesture = gestureRef.current;
    if (!gesture || !e.isPrimary) {
      return;
    }
    gestureRef.current = null;

    const isReleased = e.type === 'pointerup';
    const x = e.clientX - gesture.x;
    const y = e.clientY - gesture.y;

    if (!gesture.isPull) {
      if (isReleased && Math.hypot(x, y) < 6) {
        setIsQuiet(!isQuiet);
      }
      return;
    }

    const velocity = y / (e.timeStamp - gesture.time);
    if (isReleased && (y > PULL_DISTANCE || velocity > PULL_VELOCITY)) {
      close();
      return;
    }

    // Not pulled far enough, so the photo goes back to its place
    const image = getImage(index);
    const { transform } = image.style;
    image.style.transform = '';
    backdropRef.current.style.opacity = '';
    if (!reducedMotion) {
      image.animate([{ transform }, { transform: RESTING_FRAME.transform }], {
        duration: 300,
        easing: easeIosCss,
      });
    }
  };

  const { name, createdAt, cameraDetails } = photos[index];

  return (
    <dialog
      ref={dialogRef}
      className={styles.viewer}
      aria-label="Photo"
      data-visible={isVisible}
      data-quiet={isQuiet}
      onKeyDown={onKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      // The browser can close a dialog on its own, without the animation
      onClose={() => {
        if (!dialogRef.current?.open) {
          onClosed();
        }
      }}
    >
      <div ref={backdropRef} className={styles.backdrop} />

      <div
        ref={trackRef}
        className={styles.track}
        tabIndex={-1}
        onScroll={onTrackScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {photos.map((photo, i) => (
          <Slide
            key={photo.id}
            photo={photo}
            getTile={() => getTile(i)}
            isNear={Math.abs(i - index) <= 1}
            isCurrent={i === index}
          />
        ))}
      </div>

      <div className={styles.header}>
        <button
          type="button"
          className={styles.button}
          aria-label="Close photo"
          onClick={close}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div aria-live="polite">
          <h2 className={styles.title}>{name}</h2>
          <p className={styles.date}>{formatDate(createdAt)}</p>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.button} ${styles.previous}`}
        aria-label="Previous photo"
        disabled={index === 0}
        onClick={() => goTo(index - 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className={`${styles.button} ${styles.next}`}
        aria-label="Next photo"
        disabled={index === photos.length - 1}
        onClick={() => goTo(index + 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {cameraDetails && (
        <p className={styles.details}>
          {formatCameraDetails(cameraDetails).map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      )}

      {/* The arrow keys do the same, so the strip stays out of the tab order */}
      <div ref={stripRef} className={styles.strip}>
        {photos.map((photo, i) => (
          <button
            key={photo.id}
            type="button"
            tabIndex={-1}
            aria-label={photo.name}
            aria-current={i === index}
            onClick={() => goTo(i)}
          >
            <img
              src={getImageKitUrl(photo.imgUrl, {
                width: 120,
                quality: 70,
                format: 'auto',
              })}
              alt=""
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </dialog>
  );
};

export default PhotoViewer;

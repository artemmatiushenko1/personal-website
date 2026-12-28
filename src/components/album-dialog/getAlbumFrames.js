/**
 * The first and last frames of an album growing out of its cover in the list.
 *
 * One photo makes the whole way: it is moved and scaled from the cover to the
 * banner, while the edges around it open up. Every edge moves in a straight
 * line at the same pace, so nothing is stretched or swapped on the way.
 */
export const getAlbumFrames = ({ dialog, cover, photo }, coverImage) => {
  // The page behind can be scrolled through the menu
  const { top, bottom } = coverImage.getBoundingClientRect();
  if (bottom < 0 || top > window.innerHeight) {
    coverImage.scrollIntoView({ block: 'center', behavior: 'instant' });
  }
  const target = coverImage.getBoundingClientRect();

  // With its real shape, the photo can also show what the banner cuts off
  const { naturalWidth, naturalHeight } = coverImage;
  if (naturalWidth && naturalHeight) {
    photo.style.setProperty('--ratio', naturalWidth / naturalHeight);
    photo.dataset.whole = 'true';
  }

  // Closing starts from the top, with everything moved to where it is now. A
  // banner that is far above the screen waits right above it.
  const { scrollTop } = dialog;
  dialog.scrollTop = 0;
  const { clientWidth: width, clientHeight: height } = dialog;
  const bannerHeight = cover.offsetHeight;
  const hidden = Math.min(scrollTop, bannerHeight);

  // The cover crops the photo around its middle
  const scale = Math.max(
    target.width / photo.offsetWidth,
    target.height / photo.offsetHeight
  );
  const x =
    target.left +
    target.width / 2 -
    (photo.offsetLeft + photo.offsetWidth / 2);
  const y =
    target.top +
    target.height / 2 -
    (photo.offsetTop + photo.offsetHeight / 2);

  const right = width - target.right;
  const { borderRadius } = getComputedStyle(coverImage.parentElement);

  return {
    dialog: {
      closed: {
        clipPath: `inset(${target.top}px ${right}px ${height - target.bottom}px ${target.left}px round ${borderRadius})`,
      },
      open: { clipPath: 'inset(0px 0px 0px 0px round 0px)' },
    },
    cover: {
      closed: {
        clipPath: `inset(${target.top}px ${right}px ${bannerHeight - target.bottom}px ${target.left}px)`,
      },
      open: { clipPath: `inset(${-hidden}px 0px ${hidden}px 0px)` },
    },
    photo: {
      closed: { transform: `translate(${x}px, ${y}px) scale(${scale})` },
      open: { transform: `translate(0px, ${-hidden}px) scale(1)` },
    },
    // The text and the grid stay attached to the bottom of the photo
    info: {
      closed: {
        opacity: 0,
        transform: `translate(${target.left}px, ${target.bottom - bannerHeight}px)`,
      },
      open: { opacity: 1, transform: `translate(0px, ${-hidden}px)` },
    },
    grid: {
      closed: { transform: `translateY(${target.bottom - bannerHeight}px)` },
      open: { transform: `translateY(${-scrollTop}px)` },
    },
  };
};

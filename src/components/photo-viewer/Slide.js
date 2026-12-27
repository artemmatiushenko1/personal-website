import { useEffect, useState } from 'react';
import { getImageKitUrl } from 'utils/getImageKitUrl';
import styles from './PhotoViewer.module.css';

const getRatio = ({ naturalWidth, naturalHeight }) =>
  naturalWidth / naturalHeight || null;

/**
 * Starts with the thumbnail the grid has already loaded, and swaps it for the
 * large photo once that is ready.
 */
const Slide = ({ photo, getTile, isNear, isCurrent }) => {
  const [thumbnail] = useState(() => {
    const image = getTile()?.querySelector('img');
    return image?.complete && image.naturalWidth > 0
      ? { src: image.currentSrc, ratio: getRatio(image) }
      : null;
  });
  const [large, setLarge] = useState(null);

  useEffect(() => {
    if (!isNear || large) {
      return undefined;
    }

    let isActive = true;
    const image = new Image();
    image.src = getImageKitUrl(photo.imgUrl, {
      width: 1600,
      quality: 85,
      format: 'auto',
    });
    image
      .decode()
      .then(() => {
        if (isActive) {
          setLarge({ src: image.src, ratio: getRatio(image) });
        }
      })
      // The thumbnail stays when the large photo fails to load
      .catch(() => {});

    return () => {
      isActive = false;
    };
  }, [isNear, large, photo.imgUrl]);

  const { src, ratio } = large ?? thumbnail ?? {};

  return (
    <div className={styles.slide} aria-hidden={!isCurrent}>
      <div className={styles.stage}>
        <img
          src={src}
          alt={photo.name}
          draggable={false}
          // From the thumbnail when there is one, so the size never changes
          style={{ '--ratio': thumbnail?.ratio ?? ratio ?? 1 }}
        />
      </div>
    </div>
  );
};

export default Slide;

'use client';

import { useCallback, useRef, useState } from 'react';
import { PhotoViewer } from 'components/photo-viewer';
import { getThumbnailUrl } from 'utils/getThumbnailUrl';
import styles from './PhotoGrid.module.css';

const PhotoGrid = ({ photos }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const tilesRef = useRef([]);

  const getTile = useCallback((index) => tilesRef.current[index], []);
  const closeViewer = useCallback(() => setOpenIndex(null), []);

  return (
    <>
      <div className={styles.grid}>
        {photos.map(({ id, name, imgUrl }, i) => (
          <button
            key={id}
            ref={(tile) => {
              tilesRef.current[i] = tile;
            }}
            type="button"
            className={styles.tile}
            onClick={() => setOpenIndex(i)}
          >
            <img
              src={getThumbnailUrl(imgUrl)}
              srcSet={`${getThumbnailUrl(imgUrl, 400)} 400w, ${getThumbnailUrl(imgUrl)} 800w`}
              sizes="(max-width: 700px) 33vw, (max-width: 1045px) 25vw, 20vw"
              alt={name}
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {openIndex !== null && (
        <PhotoViewer
          photos={photos}
          initialIndex={openIndex}
          getTile={getTile}
          onClosed={closeViewer}
        />
      )}
    </>
  );
};

export default PhotoGrid;

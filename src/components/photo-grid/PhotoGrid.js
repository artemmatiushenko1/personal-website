'use client';

import { useCallback, useRef, useState, ViewTransition } from 'react';
import { PhotoViewer } from 'components/photo-viewer';
import { getThumbnailUrl } from 'utils/getThumbnailUrl';
import styles from './PhotoGrid.module.css';

/**
 * @param coverId - the photo that the album cover turns into, if any
 * @param coverTransitionName - the name it shares with that cover
 */
const PhotoGrid = ({ photos, coverId, coverTransitionName }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const tilesRef = useRef([]);

  const getTile = useCallback((index) => tilesRef.current[index], []);
  const closeViewer = useCallback(() => setOpenIndex(null), []);

  return (
    <>
      <div className={styles.grid}>
        {photos.map(({ id, name, imgUrl }, i) => {
          const isCover = id === coverId;
          const tile = (
            <button
              key={id}
              ref={(element) => {
                tilesRef.current[i] = element;
              }}
              type="button"
              className={styles.tile}
              onClick={() => setOpenIndex(i)}
            >
              {/* The cover uses the exact file of the albums page, so it is
                  already loaded when it lands here */}
              <img
                src={getThumbnailUrl(imgUrl)}
                srcSet={
                  isCover
                    ? undefined
                    : `${getThumbnailUrl(imgUrl, 400)} 400w, ${getThumbnailUrl(imgUrl)} 800w`
                }
                sizes="(max-width: 700px) 33vw, (max-width: 1045px) 25vw, 20vw"
                alt={name}
                loading={isCover ? 'eager' : 'lazy'}
              />
            </button>
          );

          return isCover ? (
            <ViewTransition
              key={id}
              name={coverTransitionName}
              share="album-cover"
              default="none"
            >
              {tile}
            </ViewTransition>
          ) : (
            tile
          );
        })}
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

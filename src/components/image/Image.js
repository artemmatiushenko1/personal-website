'use client';

import { cx } from 'utils/cx';
import { Placeholder } from 'components/placeholder';
import NextImage from 'next/image';
import { useState } from 'react';
import styles from './Image.module.css';

const Image = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const onImgLoadHandler = () => {
    setIsLoaded(true);
  };

  return (
    <>
      {!isLoaded && <Placeholder />}
      <NextImage
        src={src}
        alt={alt}
        onLoad={onImgLoadHandler}
        className={cx(styles.img, isLoaded && styles.visible)}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        loading="lazy"
        quality={100}
        unoptimized={true}
      />
    </>
  );
};

export default Image;

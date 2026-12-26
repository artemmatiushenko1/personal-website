import { Placeholder } from 'components/placeholder';
import { useState } from 'react';
import * as S from './Image.style';

const Image = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const onImgLoadHandler = () => {
    setIsLoaded(true);
  };

  return (
    <>
      {!isLoaded && <Placeholder />}
      <S.Img
        src={src}
        alt={alt}
        onLoad={onImgLoadHandler}
        className={isLoaded ? 'visible' : undefined}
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

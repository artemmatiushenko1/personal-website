import { BackLink } from 'components/back-link';
import { getImageKitUrl } from 'utils/getImageKitUrl';
import { getPhotosSummary } from 'utils/getPhotosSummary';
import { getThumbnailUrl } from 'utils/getThumbnailUrl';
import styles from './AlbumBanner.module.css';

const getBannerUrl = (imgUrl, width) =>
  getImageKitUrl(imgUrl, { width, quality: 85, format: 'auto' });

/**
 * The cover across the top of an album, with the album's name on it.
 * The other props are for AlbumDialog, which animates the parts.
 */
const AlbumBanner = ({
  album: { slug, name, cover, photos },
  coverRef,
  infoRef,
  isLargeHidden = false,
  onLargeLoad,
  onBack,
}) => (
  <header className={styles.banner}>
    <div ref={coverRef} className={styles.cover}>
      <div className={styles.photo}>
        {/* The albums page has already loaded this one, so there is a photo to
            show while the large one loads */}
        <img src={getThumbnailUrl(cover.imgUrl)} alt="" decoding="sync" />
        <img
          src={getBannerUrl(cover.imgUrl, 1600)}
          srcSet={`${getBannerUrl(cover.imgUrl, 1000)} 1000w, ${getBannerUrl(cover.imgUrl, 1600)} 1600w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          data-hidden={isLargeHidden}
          onLoad={onLargeLoad}
        />
      </div>
    </div>

    <div ref={infoRef} className={styles.info}>
      <BackLink href={`/portfolio/albums#${slug}`} onNavigate={onBack}>
        Albums
      </BackLink>
      <h1 className={styles.title}>{name}</h1>
      <p className={styles.summary}>{getPhotosSummary(photos)}</p>
    </div>
  </header>
);

export default AlbumBanner;

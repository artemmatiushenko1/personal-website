import styles from './NftCard.module.css';
import EthIcon from 'public/icons/icon-eth.svg';
import FndLogo from 'public/icons/logo-foundation.svg';
import { truncateString } from 'utils/truncateString';
import { Image } from 'components/image';

const NftCard = ({
  imgUrl,
  title,
  description,
  price,
  sold,
  platform,
  url,
  edition,
}) => {
  return (
    <div className={styles.nftCard}>
      <div className={styles.imgContainer}>
        <Image src={imgUrl} alt={title} />
      </div>
      <div>
        <div className={styles.titleWrapper}>
          <h3>{title}</h3>
          <p className={styles.edition}>Edition {edition}</p>
        </div>
        <p className={styles.desc}>{truncateString(description)}</p>
      </div>
      <div className={styles.details}>
        <div className={styles.price}>
          <EthIcon width="24px" height="24px" /> <span>{price} ETH</span>
        </div>
        <div className={styles.state} data-sold={sold}>
          {sold ? 'Sold' : 'Available'}
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.marketplaceDetails}>
        <div className={styles.platform}>
          <FndLogo width="20px" height="20px" />
          <p>{platform}</p>
        </div>
        <a className={styles.viewNftButton} href={url} target="_blank">
          View NFT
        </a>
      </div>
    </div>
  );
};

export default NftCard;

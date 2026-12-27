import styles from './Photo.module.css';
import { Image } from 'components/image';

const Photo = ({ src, alt, year, onClick }) => {
  return (
    <div className={styles.imgContainer} onClick={onClick}>
      <div className={styles.frame}>
        <div className={styles.overlay}>
          <div>{year}</div>
        </div>
        <Image src={src} alt={alt} />
      </div>
    </div>
  );
};

export default Photo;

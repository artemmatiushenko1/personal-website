import Image from 'next/image';
import styles from './LinkBox.module.css';

const LinkBox = ({ title, desc, img, url }) => {
  return (
    <div className={styles.box}>
      <a className={styles.link} href={url} target="_blank">
        <Image
          className={styles.img}
          src={img}
          alt={title}
          width={43}
          height={43}
          quality={100}
        />
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{desc}</p>
        </div>
      </a>
    </div>
  );
};

export default LinkBox;

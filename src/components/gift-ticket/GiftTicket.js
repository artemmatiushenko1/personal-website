import Image from 'next/image';
import sunset from 'public/images/gift-sunset.jpg';
import { formatDate } from 'utils/formatDate';
import QrCode from './QrCode';
import styles from './GiftTicket.module.css';

// Printed tickets can't be corrected, so a missing variable must not break them
const SITE_URL = process.env.SITE_URL || 'https://www.artem-matiushenko.com';

const GiftTicket = ({ code, recipient, session, expiresAt }) => {
  return (
    <div className={styles.wrapper}>
      <article className={styles.ticket}>
        <div className={styles.photo}>
          <Image
            src={sunset}
            alt="Artem taking a photo in a field at sunset"
            fill
            // The full size, so the PDF is as sharp as the photo allows
            sizes="768px"
            quality={100}
            // Printing must not start before the photo is there
            loading="eager"
          />
        </div>
        <div className={styles.body}>
          <p className={styles.kind}>Gift certificate</p>
          <h2 className={styles.session}>{session}</h2>
          <dl className={styles.details}>
            <div>
              <dt>For</dt>
              <dd>{recipient}</dd>
            </div>
            <div>
              <dt>Valid until</dt>
              <dd>{formatDate(expiresAt)}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.stub}>
          <div className={styles.qr}>
            <QrCode
              value={new URL(`/gift/${code}`, SITE_URL).href}
              label="QR code that opens this certificate"
            />
          </div>
          <div>
            <p className={styles.code}>{code}</p>
            <p className={styles.author}>Artem Matiushenko</p>
          </div>
        </div>
      </article>
    </div>
  );
};

export default GiftTicket;

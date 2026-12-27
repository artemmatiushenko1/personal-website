import Image from 'next/image';
import sunset from 'public/images/gift-sunset.jpg';
import { getGiftTranslations } from 'lib/giftTranslations';
import { formatDate } from 'utils/formatDate';
import QrCode from './QrCode';
import styles from './GiftTicket.module.css';

// Printed tickets can't be corrected, so a missing variable must not break them
const SITE_URL = process.env.SITE_URL || 'https://www.artem-matiushenko.com';

const GiftTicket = ({ code, recipient, session, expiresAt, lang }) => {
  const { ticket: t } = getGiftTranslations(lang);

  const url = new URL(`/gift/${code}`, SITE_URL);
  if (lang !== 'en') {
    url.searchParams.set('lang', lang);
  }

  return (
    <div className={styles.wrapper}>
      <article className={styles.ticket}>
        <div className={styles.photo}>
          <Image
            src={sunset}
            alt={t.photoAlt}
            fill
            // The full size, so the PDF is as sharp as the photo allows
            sizes="768px"
            quality={100}
            // Printing must not start before the photo is there
            loading="eager"
          />
        </div>
        <div className={styles.body}>
          <p className={styles.kind}>{t.kind}</p>
          <h2 className={styles.session}>{t.sessions[session] ?? session}</h2>
          <dl className={styles.details}>
            <div>
              <dt>{t.recipient}</dt>
              <dd>{recipient}</dd>
            </div>
            <div>
              <dt>{t.validUntil}</dt>
              <dd>{formatDate(expiresAt, lang)}</dd>
            </div>
          </dl>
        </div>
        <div className={styles.stub}>
          <div className={styles.qr}>
            <QrCode value={url.href} label={t.qrLabel} />
          </div>
          <div>
            <p className={styles.code}>{code}</p>
            <p className={styles.author}>{t.author}</p>
          </div>
        </div>
      </article>
    </div>
  );
};

export default GiftTicket;

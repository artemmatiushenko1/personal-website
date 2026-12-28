import { notFound } from 'next/navigation';
import Container from 'components/container';
import { GiftTicket } from 'components/gift-ticket';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { INSTAGRAM_URL } from 'lib/contacts';
import { getGift } from 'lib/gifts';
import { getGiftTranslations } from 'lib/giftTranslations';
import styles from 'styles/pages/Gift.module.css';
import { cx } from 'utils/cx';
import { formatDate } from 'utils/formatDate';
import SavePdfButton from './SavePdfButton';

// Always current, so a certificate stops being valid as soon as it is used
export const dynamic = 'force-dynamic';

export const generateMetadata = async ({ searchParams }) => {
  const t = getGiftTranslations((await searchParams).lang);

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    robots: { index: false, follow: false },
  };
};

// In the page rather than a stylesheet, so it only affects this page.
// The paper has the ticket's proportions, and is grey because the ticket's
// notches would be invisible on white.
const PRINT_STYLES = `
  @page { size: 210mm 83.4mm; margin: 0; }
  @media print {
    html, body {
      --color-print-page: #ececec;
      height: auto;
      background: var(--color-print-page);
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
    body > :not(:has([data-print-area])) { display: none !important; }
  }
`;

const getDescription = ({ status, expiresAt, usedAt }, t) => {
  if (status === 'used') {
    return t.used(formatDate(usedAt, t.lang));
  }
  if (status === 'expired') {
    return t.expired(formatDate(expiresAt, t.lang));
  }
  return t.valid;
};

const Gift = async ({ params, searchParams }) => {
  const { code } = await params;
  const t = getGiftTranslations((await searchParams).lang);
  const gift = await getGift(code);

  if (!gift) {
    notFound();
  }

  return (
    <Section className={cx(styles.section, styles.centered)} lang={t.lang}>
      <style>{PRINT_STYLES}</style>
      <Container className={styles.container}>
        <div className={styles.screenOnly}>
          <PageHeader
            title={t.title(gift.recipient)}
            description={getDescription(gift, t)}
          />
        </div>
        <div
          className={styles.ticket}
          data-inactive={gift.status !== 'valid'}
          data-print-area
        >
          <GiftTicket {...gift} lang={t.lang} />
        </div>
        {gift.status === 'valid' && (
          <div className={styles.screenOnly}>
            <div className={styles.info}>
              <div>
                <h2 className={styles.subtitle}>{t.includedTitle}</h2>
                <ul className={styles.included}>
                  {t.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.note}>{t.note}</p>
              </div>
              <div className={styles.actions}>
                <a
                  className={styles.bookButton}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener"
                >
                  {t.book}
                </a>
                <SavePdfButton>{t.save}</SavePdfButton>
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
};

export default Gift;

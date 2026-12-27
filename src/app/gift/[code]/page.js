import { notFound } from 'next/navigation';
import Container from 'components/container';
import { GiftTicket } from 'components/gift-ticket';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { getGift } from 'lib/gifts';
import styles from 'styles/pages/Gift.module.css';
import { formatDate } from 'utils/formatDate';
import SavePdfButton from './SavePdfButton';

// Always current, so a certificate stops being valid as soon as it is used
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Gift certificate - Artem Matiushenko',
  description: 'A gift certificate for a photo session with Artem Matiushenko',
  robots: { index: false, follow: false },
};

const INCLUDED = ['1-hour outdoor session', 'Up to 30 edited photos'];

const BOOKING_URL = 'https://www.instagram.com/_artemko/';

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

const getDescription = ({ status, expiresAt, usedAt }) => {
  if (status === 'used') {
    return `This certificate was used on ${formatDate(usedAt)}`;
  }
  if (status === 'expired') {
    return `This certificate expired on ${formatDate(expiresAt)}`;
  }
  return 'Message me on Instagram to pick a date';
};

const Gift = async ({ params }) => {
  const { code } = await params;
  const gift = await getGift(code);

  if (!gift) {
    notFound();
  }

  return (
    <Section className={styles.section}>
      <style>{PRINT_STYLES}</style>
      <Container className={styles.container}>
        <div className={styles.screenOnly}>
          <PageHeader
            title={`A gift for ${gift.recipient}`}
            description={getDescription(gift)}
          />
        </div>
        <div
          className={styles.ticket}
          data-inactive={gift.status !== 'valid'}
          data-print-area
        >
          <GiftTicket {...gift} />
        </div>
        {gift.status === 'valid' && (
          <div className={styles.screenOnly}>
            <div className={styles.info}>
              <div>
                <h2 className={styles.subtitle}>What’s included</h2>
                <ul className={styles.included}>
                  {INCLUDED.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className={styles.note}>
                  We’ll pick another date if the weather is bad
                </p>
              </div>
              <div className={styles.actions}>
                <a
                  className={styles.bookButton}
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener"
                >
                  Book your session
                </a>
                <SavePdfButton />
              </div>
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
};

export default Gift;

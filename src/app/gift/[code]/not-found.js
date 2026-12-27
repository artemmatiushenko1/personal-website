'use client';

import { useSearchParams } from 'next/navigation';
import Container from 'components/container';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import { getGiftTranslations } from 'lib/giftTranslations';
import styles from 'styles/pages/Gift.module.css';

const GiftNotFound = () => {
  const t = getGiftTranslations(useSearchParams().get('lang'));

  return (
    <Section className={styles.section} lang={t.lang}>
      <Container className={styles.container}>
        <PageHeader title={t.notFoundTitle} description={t.notFoundDescription} />
      </Container>
    </Section>
  );
};

export default GiftNotFound;

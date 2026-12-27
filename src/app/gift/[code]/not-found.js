import Container from 'components/container';
import { PageHeader } from 'components/page-header';
import { Section } from 'components/section';
import styles from 'styles/pages/Gift.module.css';

const GiftNotFound = () => (
  <Section className={styles.section}>
    <Container className={styles.container}>
      <PageHeader
        title="Certificate not found"
        description="Check the code in the link, or scan the QR code on the ticket again"
      />
    </Container>
  </Section>
);

export default GiftNotFound;

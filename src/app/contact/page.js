import { notFound } from 'next/navigation';
import { ContactForm } from 'components/contact-form';
import Container from 'components/container';
import styles from 'src/styles/pages/Contact.module.css';
import { Section } from 'components/section';
import { createMetadata } from 'utils/createMetadata';

export const metadata = createMetadata({
  title: 'Contact me - Artem Matiushenko',
  description:
    'If you need to discuss something with a photographer Artem Matiushenko, you can directly contact him using this form or by his email',
  keywords:
    'Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, photo, contact, contact me, email',
  path: '/contact',
});

const Contact = () => {
  // The page is hidden for now
  notFound();

  return (
    <Section className={styles.section}>
      <Container className={styles.container}>
        <div className={styles.text}>
          <h2 className={styles.title}>Contact me</h2>
          <p>
            If you need to discuss something with me or you want to purpose
            any collaboration you can reach me out directly using my email or
            by this form.
          </p>
          <p className={styles.email}>📧 artom.matyushenko@gmail.com</p>
        </div>
        <ContactForm />
      </Container>
    </Section>
  );
};

export default Contact;

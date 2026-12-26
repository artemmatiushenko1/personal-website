import { ContactForm } from 'components/contact-form';
import Container from 'components/container';
import { motion } from 'motion/react';
import Head from 'next/head';
import styles from 'src/styles/pages/Contact.module.css';
import { Section } from 'components/section';
import { pageVariants } from 'styles/animations/pageVariants';

const metadata = {
  description:
    'If you need to discuss something with a photographer Artem Matiushenko, you can directly contact him using this form or by his email',
};

const Contact = () => {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <Head>
        <title>Contact me - Artem Matiushenko</title>
        <link
          rel="canonical"
          href="https://www.artem-matiushenko.com/contact"
        />
        <meta name="description" content={metadata.description} />
        <meta
          name="keywords"
          content="Artem Matiushenko, artemko, Ukraine, photographer, portfolio, артем матюшенко, photo, contact, contact me, email"
        />
        <meta property="og:title" content="Contact me - Artem Matiushenko" />
        <meta property="og:description" content={metadata.description} />
        <meta name="twitter:title" content="Contact me - Artem Matiushenko" />
        <meta name="twitter:description" content={metadata.description} />
        <meta
          name="twitter:url"
          content="https://www.artem-matiushenko.com/contact"
        />
      </Head>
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
    </motion.div>
  );
};

export const getStaticProps = async () => {
  return {
    notFound: true,
  };
};

export default Contact;

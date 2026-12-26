import Layout from 'components/layout';
import Head from 'next/head';
import { AnimatePresence } from 'motion/react';
import 'yet-another-react-lightbox/styles.css';
import 'styles/globals.css';

const App = ({ Component, pageProps, router }) => {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout>
        <AnimatePresence mode="wait">
          <Component {...pageProps} key={router.pathname} />
        </AnimatePresence>
      </Layout>
    </>
  );
};

export default App;

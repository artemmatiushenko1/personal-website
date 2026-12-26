import Layout from 'components/layout';
import Head from 'next/head';
import ThemeConfig from 'theme/index';
import { AnimatePresence } from 'motion/react';
import 'yet-another-react-lightbox/styles.css';

const App = ({ Component, pageProps, router }) => {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <ThemeConfig>
        <Layout>
          <AnimatePresence mode="wait">
            <Component {...pageProps} key={router.pathname} />
          </AnimatePresence>
        </Layout>
      </ThemeConfig>
    </>
  );
};

export default App;

import Layout from 'components/layout';
import 'yet-another-react-lightbox/styles.css';
import 'styles/globals.css';

export const metadata = {
  metadataBase: new URL('https://www.artem-matiushenko.com'),
  authors: { name: 'Artem Matiushenko' },
  icons: {
    shortcut: { url: '/favicon.ico', type: 'image/x-icon' },
    apple: '/apple-touch-icon.png',
    icon: [
      { url: '/android-chrome-512x512.png', type: 'image/png', sizes: '512x512' },
      { url: '/android-chrome-192x192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
  },
};

export const viewport = {
  themeColor: '#ffffff',
};

const RootLayout = ({ children }) => {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Abel&family=Courier+Prime&family=Inter:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
};

export default RootLayout;

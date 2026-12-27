'use client';

import Navigation from 'components/navigation/Navigation.js';
import { Socials } from 'components/socials';
import { ScrollTopFab } from 'components/scroll-top-fab';
import { usePathname } from 'next/navigation';
import useMediaQuery from 'src/hooks/useMediaQuery.js';
import { Footer } from 'components/footer';
import breakpoints from 'theme/breakpoints';
import { MotionConfig } from 'motion/react';

const Layout = ({ children }) => {
  const pathname = usePathname();
  // The photos there reach the edges, so floating buttons would cover them
  const isPortfolio = pathname.startsWith('/portfolio');
  const isMobile = useMediaQuery(`(max-width: ${breakpoints.small})`);

  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      {!isMobile && <Socials hidden={pathname === '/links' || isPortfolio} />}
      {children}
      <Footer aboveTabBar={isPortfolio} />
      {pathname !== '/contact' && !isPortfolio && <ScrollTopFab />}
    </MotionConfig>
  );
};

export default Layout;

'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AlbumsIcon, GridIcon } from 'components/animated-icons';
import Tab from './Tab';
import styles from './PortfolioShell.module.css';

const ALBUMS_PATH = '/portfolio/albums';

/** Wraps the portfolio pages with a tab bar that stays while they change */
const PortfolioShell = ({ children }) => {
  const pathname = usePathname();
  const [showWhole, setShowWhole] = useState(false);
  const isInAlbums = pathname.startsWith(ALBUMS_PATH);

  return (
    <div data-whole-photos={showWhole}>
      {children}
      {/* Inline, because CSS modules would rename it. Used in globals.css */}
      <div
        className={styles.bar}
        style={{ viewTransitionName: 'portfolio-bar' }}
      >
        <nav
          className={styles.tabs}
          aria-label="Portfolio"
          data-second-active={isInAlbums}
        >
          <Tab href="/portfolio" Icon={GridIcon}>
            Library
          </Tab>
          <Tab href={ALBUMS_PATH} exact={false} Icon={AlbumsIcon}>
            Albums
          </Tab>
        </nav>
        {/* The list of albums has no photo grid to change */}
        {pathname !== ALBUMS_PATH && (
          <button
            type="button"
            className={styles.toggle}
            aria-label="Show whole photos"
            aria-pressed={showWhole}
            onClick={() => setShowWhole(!showWhole)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d={
                  showWhole
                    ? 'M8 3v5H3M12 17v-5h5M8 8L3 3M12 12l5 5'
                    : 'M3 8V3h5M17 12v5h-5M3 3l5 5M17 17l-5-5'
                }
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default PortfolioShell;

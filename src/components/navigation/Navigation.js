import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import NavLink from 'components/nav-link/NavLink';
import styles from './Navigation.module.css';

const routes = [
  { path: '/', name: 'Home' },
  { path: '/portfolio', name: 'Portfolio' },
  { path: '/links', name: 'Links' },
];

const Navigation = () => {
  const pathname = usePathname();
  // Updated on click, so the swatch moves before the next page has loaded
  const [selectedPage, setSelectedPage] = useState(pathname);

  useEffect(() => {
    setSelectedPage(pathname);
  }, [pathname]);

  const activeIndex = routes.findIndex(({ path }) => path === selectedPage);
  const hasActiveTab = activeIndex !== -1;

  // On pages without a tab the swatch fades out where it was last shown
  const [swatchIndex, setSwatchIndex] = useState(Math.max(activeIndex, 0));
  if (hasActiveTab && activeIndex !== swatchIndex) {
    setSwatchIndex(activeIndex);
  }

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div
          className={styles.tabs}
          style={{ '--tab-count': routes.length, '--tab-index': swatchIndex }}
        >
          <ul className={styles.list}>
            {routes.map(({ path, name }) => (
              <li key={path}>
                <NavLink
                  href={path}
                  className={styles.tab}
                  onNavigate={() => setSelectedPage(path)}
                >
                  {name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* A copy of the tabs in their active colors, clipped to one tab.
              Moving the clip moves the swatch and recolors the text with it. */}
          <div
            className={styles.activeTabs}
            data-visible={hasActiveTab}
            aria-hidden="true"
          >
            {routes.map(({ path, name }) => (
              <span key={path} className={styles.tab}>
                {name}
              </span>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;

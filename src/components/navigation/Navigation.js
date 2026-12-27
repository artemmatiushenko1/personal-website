import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAnimation, useReducedMotion } from 'motion/react';
import NavLink from 'components/nav-link/NavLink';
import { GalleryIcon, HomeIcon, LinkIcon } from 'components/animated-icons';
import styles from './Navigation.module.css';

const routes = [
  { path: '/', name: 'Home', Icon: HomeIcon },
  { path: '/portfolio', name: 'Portfolio', Icon: GalleryIcon },
  { path: '/links', name: 'Links', Icon: LinkIcon },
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

  // One control for every icon, because only the active tab's icon is visible
  const iconControls = useAnimation();
  const reducedMotion = useReducedMotion();

  const playIcon = () => {
    if (!reducedMotion) {
      iconControls.start('animate');
    }
  };

  const isActive = (path) => path === selectedPage;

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
                  data-active={isActive(path)}
                  onPointerEnter={() => isActive(path) && playIcon()}
                  onNavigate={() => {
                    setSelectedPage(path);
                    playIcon();
                  }}
                >
                  <span className={styles.label}>{name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          {/* A copy of the tabs in their active look, clipped to one tab.
              Moving the clip moves the swatch and recolors the text with it. */}
          <div
            className={styles.activeTabs}
            data-visible={hasActiveTab}
            aria-hidden="true"
          >
            {routes.map(({ path, name, Icon }) => (
              <span
                key={path}
                className={styles.tab}
                data-active={isActive(path)}
              >
                <span className={styles.label}>
                  <span className={styles.icon}>
                    <Icon controls={iconControls} />
                  </span>
                  {name}
                </span>
              </span>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navigation;

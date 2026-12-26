import styles from './Navigation.module.css';
import LogoSvg from 'public/icons/logo.svg';
import { HamburgerButton } from 'components/humburger-button';
import { useState, useEffect } from 'react';
import NavLink from 'components/nav-link/NavLink';
import useMediaQuery from 'src/hooks/useMediaQuery';
import { useRouter } from 'next/router';
import { motion } from 'motion/react';
import breakpoints from 'theme/breakpoints';

const routes = [
  { path: '/', name: 'Home' },
  { path: '/portfolio', name: 'Portfolio' },
  { path: '/links', name: 'Links' },
];

const Navigation = () => {
  const isTablet = useMediaQuery(`(max-width: ${breakpoints.medium})`);
  const [isNavVisible, setIsNavVisible] = useState(false);
  const { pathname } = useRouter();
  const [selectedPage, setSelectedPage] = useState(pathname);

  useEffect(() => {
    setSelectedPage(pathname);
  }, [pathname]);

  const toggleHav = () => {
    setIsNavVisible((prevState) => {
      return !prevState;
    });
  };

  const onNavItemSelected = (path) => {
    setIsNavVisible(false);
    setSelectedPage(path);
  };

  return (
    <motion.header
      className={styles.header}
      initial={{ y: '-100%', x: '-50%', opacity: 0 }}
      animate={{ y: 0, x: '-50%', opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className={styles.navContainer}>
        <NavLink href="/">
          <LogoSvg className={styles.logo} />
        </NavLink>
        {isTablet ? (
          <HamburgerButton isActive={isNavVisible} onClick={toggleHav} />
        ) : null}
        <nav className={styles.nav} data-visible={isNavVisible}>
          <ul className={styles.linksList}>
            {routes.map(({ path, name }) => (
              <li
                key={name}
                className={[
                  styles.listItem,
                  selectedPage === path ? styles.selected : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => {
                  onNavItemSelected(path);
                }}
              >
                <NavLink href={path} title={name}>
                  {name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Navigation;

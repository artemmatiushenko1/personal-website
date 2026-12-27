import { cx } from 'utils/cx';
import styles from './NavLink.module.css';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({
  href,
  exact = true,
  onClick,
  children,
  title,
  className,
}) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cx(styles.button, className, isActive && 'active')}
      title={title}
    >
      {children}
    </Link>
  );
};

export default NavLink;

import styles from './NavLink.module.css';
import Link from 'next/link';
import { useRouter } from 'next/router';

const NavLink = ({
  href,
  exact = true,
  onClick,
  children,
  title,
  className,
}) => {
  const { pathname } = useRouter();
  const isActive = exact ? pathname === href : pathname.startsWith(href);
  const classes = [styles.button, className, isActive ? 'active' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <Link href={href} onClick={onClick} className={classes} title={title}>
      {children}
    </Link>
  );
};

export default NavLink;

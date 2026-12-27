import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, exact = true, onNavigate, children, className }) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      className={className}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </Link>
  );
};

export default NavLink;

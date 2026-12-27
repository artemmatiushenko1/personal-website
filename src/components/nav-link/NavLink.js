import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, exact = true, children, ...props }) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      {...props}
    >
      {children}
    </Link>
  );
};

export default NavLink;

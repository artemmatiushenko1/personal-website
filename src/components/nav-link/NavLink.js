import * as S from './NavLink.style';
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

  return (
    <S.Button
      as={Link}
      href={href}
      onClick={onClick}
      className={[className, isActive ? 'active' : ''].filter(Boolean).join(' ') || undefined}
      title={title}
    >
      {children}
    </S.Button>
  );
};

export default NavLink;

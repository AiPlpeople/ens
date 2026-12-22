import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type SmartLinkProps = {
  to: string;
  className?: string;
  children: ReactNode;
  'data-active'?: boolean;
  'aria-current'?: 'page' | undefined;
};

/** 외부 주소(http)는 새 창으로, 내부 주소는 페이지 이동으로 연결합니다. */
export default function SmartLink({ to, children, ...rest }: SmartLinkProps) {
  if (/^https?:\/\//.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} {...rest}>
      {children}
    </Link>
  );
}

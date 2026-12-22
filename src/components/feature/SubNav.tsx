import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import SmartLink from '@/components/feature/SmartLink';
import type { NavItem } from '@/mocks/home';

type SubNavProps = {
  items: NavItem[];
};

export default function SubNav({ items }: SubNavProps) {
  const { pathname } = useLocation();
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const activeEl = list.querySelector<HTMLElement>('[data-active="true"]');
    if (!activeEl) return;
    list.scrollTo({ left: Math.max(0, activeEl.offsetLeft - 16), behavior: 'auto' });
  }, [pathname]);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-background-50 border-b border-background-200 sticky top-16 md:top-20 z-40">
      <nav aria-label="하위 메뉴" className="max-w-7xl mx-auto px-2 md:px-6 py-2">
        <ul ref={listRef} className="no-scrollbar flex items-stretch overflow-x-auto border border-background-200 rounded-md bg-background-100">
          {items.map((it) => {
            const base = it.href.split('#')[0];
            const isActive = !it.href.includes('#') && pathname === base;
            return (
              <li key={`${it.label}-${it.href}`} className="shrink-0 md:flex-1 border-r border-background-200 last:border-r-0">
                <SmartLink
                  to={it.href}
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-full flex items-center justify-center gap-1.5 px-4 md:px-3 py-3 text-[13px] md:text-sm whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-accent-500 text-white font-semibold'
                      : 'text-foreground-700 hover:bg-accent-50 hover:text-accent-700'
                  }`}
                >
                  {it.label}
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
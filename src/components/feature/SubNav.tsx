import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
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
      <nav aria-label="하위 메뉴" className="max-w-7xl mx-auto px-2 md:px-6">
        <ul ref={listRef} className="no-scrollbar flex items-center gap-0.5 md:gap-1 overflow-x-auto">
          {items.map((it) => {
            const base = it.href.split('#')[0];
            const isActive = !it.href.includes('#') && pathname === base;
            return (
              <li key={`${it.label}-${it.href}`} className="shrink-0">
                <Link
                  to={it.href}
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative flex items-center gap-1.5 px-3 md:px-4 py-3.5 text-[13px] md:text-sm whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'text-accent-700 font-medium'
                      : 'text-foreground-600 hover:text-foreground-950'
                  }`}
                >
                  {it.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-accent-500" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
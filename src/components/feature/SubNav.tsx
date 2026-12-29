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
  const childListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    [listRef.current, childListRef.current].forEach((list) => {
      const activeEl = list?.querySelector<HTMLElement>('[data-active="true"]');
      if (!list || !activeEl) return;
      const offset = activeEl.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft;
      list.scrollTo({ left: Math.max(0, offset - 16), behavior: 'auto' });
    });
  }, [pathname]);

  if (items.length === 0) return null;

  const isWithin = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const children = items.find((it) => it.children && isWithin(it.href))?.children;

  return (
    <div className="w-full bg-background-50 border-b border-background-200 sticky top-16 md:top-20 z-40">
      <nav aria-label="하위 메뉴" className="max-w-7xl mx-auto px-2 md:px-6 py-2">
        <ul ref={listRef} className={`no-scrollbar flex items-stretch overflow-x-auto border border-background-200 rounded-md bg-background-100 ${items.length === 1 ? 'justify-center' : ''}`}>
          {items.map((it) => {
            const base = it.href.split('#')[0];
            const isActive = !it.href.includes('#') && isWithin(base);
            return (
              <li key={`${it.label}-${it.href}`} className={`shrink-0 border-background-200 ${items.length === 1 ? 'min-w-[120px] md:w-44' : 'md:flex-1 border-r last:border-r-0'}`}>
                <SmartLink
                  to={it.href}
                  data-active={isActive}
                  aria-current={pathname === base ? 'page' : undefined}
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
        {children && (
          <ul ref={childListRef} aria-label="세부 항목" className="no-scrollbar mt-2 flex items-stretch gap-1.5 overflow-x-auto">
            {children.map((child) => {
              const isActive = pathname === child.href;
              return (
                <li key={child.href} className="shrink-0 md:flex-1">
                  <SmartLink
                    to={child.href}
                    data-active={isActive}
                    aria-current={isActive ? 'page' : undefined}
                    className={`h-full flex items-center justify-center px-3 py-2 rounded-md border text-[13px] whitespace-nowrap cursor-pointer transition-colors ${
                      isActive
                        ? 'border-accent-500 bg-accent-50 text-accent-700 font-semibold'
                        : 'border-background-200 bg-background-50 text-foreground-700 hover:border-accent-300 hover:text-accent-700'
                    }`}
                  >
                    {child.label}
                  </SmartLink>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </div>
  );
}
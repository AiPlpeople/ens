import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SmartLink from '@/components/feature/SmartLink';
import LangToggle from '@/components/feature/LangToggle';
import { navGroups } from '@/mocks/home';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActive(null);
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled || open;
  // 인증현황처럼 다른 메뉴의 하위 주소를 쓰는 항목이 있어, 가장 길게 일치하는 메뉴 하나만 선택 표시합니다.
  const currentHref = navGroups
    .map((g) => g.href)
    .filter((href) => location.pathname === href || location.pathname.startsWith(`${href}/`))
    .sort((a, b) => b.length - a.length)[0];
  const textColor = 'text-foreground-900';

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-background-50/95 backdrop-blur-sm transition-colors duration-300 ${
        solid ? 'border-b border-background-200' : 'border-b border-background-100'
      }`}
      onMouseLeave={() => setActive(null)}
    >
      <nav className="flex items-center justify-between h-16 md:h-20 px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 cursor-pointer shrink-0" aria-label="ENS Electric 홈">
          <img
            src={`${import.meta.env.BASE_URL}images/ens-star.png`}
            alt="ENS Electric 로고"
            title="ENS Electric 로고"
            className="h-[23px] md:h-[32px] w-auto"
          />
          <span className="flex items-baseline gap-1 font-display leading-none font-semibold tracking-[-0.02em] text-[#636366]">
            <span className="text-[22px] md:text-[31px]">ENS</span>
            <span className="text-[15px] md:text-[21px]">Electric</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4 shrink-0 ">
        <ul className="hidden lg:flex items-center h-20">
          {navGroups.map((g) => {
            const isCurrent = g.href === currentHref;
            return (
            <li key={g.label} className="relative h-full flex items-center" onMouseEnter={() => { if (!open) { setActive(g.label); setActiveSub(null); } }}>
              <Link
                to={g.href}
                className={`relative px-2 min-[1440px]:px-3 min-[1600px]:px-4 h-full flex items-center text-[18px] xl:text-[27px] font-semibold tracking-[-0.01em] whitespace-nowrap cursor-pointer transition-colors ${
                  active === g.label || isCurrent ? 'text-primary-700' : textColor
                }`}
              >
                {g.label}
                {isCurrent && (
                  <span className="absolute bottom-4 left-1/2 -translate-x-1/2 w-6 h-[2px] bg-accent-500" />
                )}
              </Link>
              {!open && active === g.label && g.items.length > 0 && (
                <div className="absolute top-20 left-0 min-w-[212px] bg-background-50 border border-background-200 rounded-md py-1.5">
                  {g.items.map((it) => (
                    <div
                      key={`${g.label}-${it.label}`}
                      className="relative"
                      onMouseEnter={() => setActiveSub(it.label)}
                      onFocus={() => setActiveSub(it.label)}
                    >
                    <SmartLink
                      to={it.href}
                      className={`flex items-center justify-between gap-3 px-4 py-2.5 text-[15px] hover:text-primary-800 hover:bg-background-100 whitespace-nowrap cursor-pointer transition-colors ${
                        activeSub === it.label ? 'text-primary-800 bg-background-100' : 'text-foreground-700'
                      }`}
                    >
                      <span>{it.label}</span>
                      {it.isNew && (
                        <span className="px-1.5 py-0.5 rounded bg-accent-100 text-accent-800 text-[10px] font-medium">NEW</span>
                      )}
                      {it.children && <i className="ri-arrow-right-s-line text-foreground-400" />}
                    </SmartLink>
                    {it.children && activeSub === it.label && (
                      <div className="absolute top-0 left-full -mt-[7px] min-w-[230px] bg-background-50 border border-background-200 rounded-md py-1.5">
                        {it.children.map((child) => (
                          <Link
                            key={child.href}
                            to={child.href}
                            className="block px-4 py-2.5 text-[15px] text-foreground-700 hover:text-primary-800 hover:bg-background-100 whitespace-nowrap cursor-pointer transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                    </div>
                  ))}
                </div>
              )}
            </li>
            );
          })}
          <li className="h-full flex items-center pl-3">
            <LangToggle />
          </li>
          <li className="h-full flex items-center pl-1">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className={`w-11 h-11 flex items-center justify-center text-2xl cursor-pointer transition-colors ${
                active ? 'text-primary-700' : textColor
              } hover:text-primary-700`}
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={open}
              onMouseEnter={() => setActive(null)}
            >
              <i className={open ? 'ri-close-line' : 'ri-menu-line'} />
            </button>
          </li>
        </ul>

          <LangToggle className="lg:hidden" />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className={`lg:hidden w-11 h-11 flex items-center justify-center text-2xl cursor-pointer ${textColor}`}
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
          >
            <i className={open ? 'ri-close-line' : 'ri-menu-line'} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="bg-background-50 border-t border-background-200 overflow-y-auto overscroll-contain max-h-[calc(100dvh-4rem)] md:max-h-[calc(100dvh-5rem)] pb-safe">
          <div className="max-w-7xl mx-auto px-4 md:px-6 pt-2 md:pt-7 pb-4 md:pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-1">
            {navGroups.map((g) => (
              <div key={g.label} className="border-b border-background-200 py-3 lg:border-b-0 lg:py-0">
                <Link
                  to={g.href}
                  className="flex items-center justify-between gap-3 py-1 text-[15px] font-semibold text-foreground-950 cursor-pointer"
                >
                  {g.label}
                  <span className="w-4 h-4 flex items-center justify-center text-foreground-400 text-[15px]">
                    <i className="ri-arrow-right-s-line" />
                  </span>
                </Link>
                {g.items.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <SmartLink
                      key={`m-${g.label}-${it.label}`}
                      to={it.href}
                      className="inline-flex items-center gap-1 rounded-md border border-background-200 bg-background-100 px-2.5 py-1.5 text-[12.5px] leading-none text-foreground-700 active:border-primary-300 active:text-primary-800 cursor-pointer"
                    >
                      {it.label}
                      {it.isNew && <span className="text-accent-700 text-[9.5px] font-semibold">N</span>}
                    </SmartLink>
                  ))}
                </div>
                )}
              </div>
            ))}
            </div>

            <div className="mt-4 md:mt-7 grid grid-cols-1 sm:grid-cols-2 gap-2 md:max-w-lg">
              <Link
                to="/support/contact"
                className="flex items-center justify-center gap-2 py-3.5 rounded-md bg-primary-600 text-background-50 text-[14px] font-medium cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-send-line" /></span>
                영업 · 견적 문의
              </Link>
              <a
                href="tel:0314818611"
                className="flex items-center justify-center gap-2 py-3.5 rounded-md border border-background-300 text-foreground-900 text-[14px] cursor-pointer active:bg-background-100"
              >
                <span className="w-4 h-4 flex items-center justify-center text-primary-700"><i className="ri-phone-line" /></span>
                031-481-8611
              </a>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-foreground-500 break-keep">
              경기 안산시 단원구 범지기로 13 · 평일 09:00 ~ 18:00
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
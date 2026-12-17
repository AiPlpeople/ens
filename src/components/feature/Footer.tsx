import { Link } from 'react-router-dom';
import { navGroups } from '@/mocks/home';

const footerNav = [
  ...navGroups.map((g) => ({ label: g.label, to: g.href })),
  { label: '공약 책자', to: '/booklet' },
  { label: 'English', to: '/' },
  { label: 'blog', to: '/pr/news' },
];

const companyFacts = [
  { label: '회사명', value: '(주)이엔에스일렉트릭' },
  { label: '대표자', value: '안병운, 이재광' },
  { label: '주소', value: '경기 광주시 곤지암읍 곤지암로7길 68 (광천E타워) 13층' },
];

const companyFactsSecond = [
  { label: '전화', value: '02-2240-9900' },
  { label: '팩스', value: '02-2240-9999' },
  { label: '사업자등록번호', value: '129-81-24831' },
];

export default function Footer() {
  return (
    <footer className="relative bg-primary-950">
      <div className="h-[2px] w-full bg-background-50/25" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-9 md:pt-11 pb-safe-footer">
        <nav aria-label="푸터 메뉴" className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-y-2">
          {footerNav.map((item, idx) => (
            <span key={item.label} className="flex items-center">
              {idx > 0 && <span className="hidden sm:block mx-3 md:mx-4 h-3 w-px bg-background-50/25" />}
              <Link
                to={item.to}
                className="text-[12.5px] md:text-[12.5px] text-background-50/80 hover:text-background-50 whitespace-nowrap cursor-pointer transition-colors"
              >
                {item.label}
              </Link>
            </span>
          ))}
        </nav>

        <div className="mt-6 md:mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8">
            <ul className="flex flex-col gap-2">
              <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                {companyFacts.map((f) => (
                  <span key={f.label} className="flex items-baseline gap-1.5">
                    <span className="text-[11px] text-background-50/45">{f.label}:</span>
                    <span className="text-[11.5px] md:text-[12px] text-background-50/85 break-keep">{f.value}</span>
                  </span>
                ))}
              </li>
              <li className="flex flex-wrap items-baseline gap-x-6 gap-y-1">
                {companyFactsSecond.map((f) => (
                  <span key={f.label} className="flex items-baseline gap-1.5">
                    <span className="text-[11px] text-background-50/45">{f.label}:</span>
                    <span className="text-[11.5px] md:text-[12px] text-background-50/85">{f.value}</span>
                  </span>
                ))}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] text-background-50/45">본사/공장/연구소 :</p>
            <p className="mt-1 text-[11.5px] md:text-[12px] leading-[1.75] text-background-50/85 break-keep">
              경기도 안산시 단원구 범지기로 13(목내동)
            </p>
          </div>
        </div>

        <p className="mt-6 md:mt-7 pt-5 border-t border-background-50/15 text-[10.5px] md:text-[11px] tracking-[0.02em] text-background-50/45">
          COPYRIGHT (c) (주)이엔에스일렉트릭 ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
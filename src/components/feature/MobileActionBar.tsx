import { Link, useLocation } from 'react-router-dom';

const PHONE = '031-481-8611';

export default function MobileActionBar() {
  const { pathname } = useLocation();
  const isContact = pathname.startsWith('/support/contact');
  const isDownloads = pathname.startsWith('/support/downloads');

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-background-200 bg-background-50/95 backdrop-blur-md">
      <nav aria-label="모바일 빠른 메뉴" className="pb-safe px-2 pt-1.5">
        <ul className="grid grid-cols-3 items-stretch gap-1">
          <li>
            <a
              href={`tel:${PHONE.replace(/-/g, '')}`}
              className="flex h-full flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 text-foreground-800 active:bg-background-100 cursor-pointer transition-colors"
            >
              <span className="w-5 h-5 flex items-center justify-center text-[17px] text-accent-600">
                <i className="ri-phone-line" />
              </span>
              <span className="text-[11px] font-medium whitespace-nowrap">전화 상담</span>
            </a>
          </li>
          <li>
            <Link
              to="/support/contact"
              aria-current={isContact ? 'page' : undefined}
              className={`flex h-full flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 cursor-pointer transition-colors ${
                isContact ? 'bg-accent-600 text-background-50' : 'bg-accent-50 text-accent-800 active:bg-accent-100'
              }`}
            >
              <span className="w-5 h-5 flex items-center justify-center text-[17px]">
                <i className="ri-mail-send-line" />
              </span>
              <span className="text-[11px] font-semibold whitespace-nowrap">견적 문의</span>
            </Link>
          </li>
          <li>
            <Link
              to="/support/downloads"
              aria-current={isDownloads ? 'page' : undefined}
              className={`flex h-full flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1.5 cursor-pointer transition-colors ${
                isDownloads ? 'bg-background-200 text-foreground-950' : 'text-foreground-800 active:bg-background-100'
              }`}
            >
              <span className="w-5 h-5 flex items-center justify-center text-[17px] text-accent-600">
                <i className="ri-file-download-line" />
              </span>
              <span className="text-[11px] font-medium whitespace-nowrap">자료실</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
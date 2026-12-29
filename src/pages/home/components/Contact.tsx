import { useState, type FormEvent } from 'react';
import { products, contactDepts, salesContact, techContact } from '@/mocks/home';
import Lines from '@/components/feature/Lines';

const SUBMIT_URL = 'https://readdy.ai/api/form/dcgv36a9rgnnt8ifm77g';

type ContactProps = {
  variant?: 'sales' | 'tech';
};

const variantCopy = {
  sales: {
    eyebrow: 'Sales',
    title: '영업 · 견적 문의',
    desc: '제품 사양과 수량, 납기 희망일을 알려주시면 과천사무소 영업 담당자가 반 구성과 견적을 안내해 드립니다. 영업일 기준 1일 내에 연락드립니다.',
    dept: '영업 · 견적 문의',
  },
  tech: {
    eyebrow: 'Technical',
    title: '기술 문의',
    desc: '사양 검토, 계통 구성, 시험·인증 등 기술 관련 문의를 남겨주시면 안산 본사·연구소 기술 담당자가 답변드립니다. 영업일 기준 1일 내에 연락드립니다.',
    dept: '기술 상담',
  },
};

export default function Contact({ variant = 'sales' }: ContactProps) {
  const copy = variantCopy[variant];
  const office = variant === 'sales' ? salesContact : techContact;
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [formError, setFormError] = useState('');
  const [count, setCount] = useState(0);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    const trap = String(fd.get('company_alt') ?? '').trim();
    fd.delete('company_alt');
    if (trap) {
      setStatus('success');
      return;
    }
    const required = ['company', 'name', 'phone', 'email', 'message'];
    const missing = required.some((k) => !String(fd.get(k) ?? '').trim());
    if (missing) {
      setFormError('회사명, 담당자명, 연락처, 이메일, 문의 내용을 모두 입력해 주세요.');
      return;
    }
    setStatus('sending');
    setFormError('');
    try {
      const res = await fetch(SUBMIT_URL, { method: 'POST', body: fd });
      const responseText = await res.text();
      let parsed: { code?: string; message?: string; meta?: { message?: string; detail?: string } } | null = null;
      try {
        parsed = JSON.parse(responseText) as typeof parsed;
      } catch {
        parsed = null;
      }
      const serverMsg =
        parsed?.meta?.message || parsed?.meta?.detail || parsed?.message || responseText;
      const failed =
        !res.ok ||
        parsed?.code !== 'OK' ||
        String(serverMsg ?? '').toLowerCase().includes('spam');
      if (failed) {
        setFormError(String(serverMsg || '문의 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.'));
        setStatus('idle');
        return;
      }
      setStatus('success');
      setFormError('');
      setCount(0);
      form.reset();
    } catch {
      setFormError('네트워크 오류로 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="bg-background-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="reveal mb-10 md:mb-14">
          <p className="font-label text-accent-600 text-sm mb-3">{copy.eyebrow}</p>
          <h2 className="font-heading text-2xl md:text-4xl font-bold leading-snug text-brand">
            {copy.title}
          </h2>
          <p className="mt-4 text-sm text-foreground-600 leading-relaxed break-keep"><Lines text={copy.desc} /></p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          <div className="reveal lg:col-span-2 flex flex-col gap-4">
            <div className="bg-background-50 border border-background-200 rounded-lg p-6">
              <h3 className="font-heading text-base md:text-lg font-bold text-foreground-950 mb-4">{office.title}</h3>
              <ul className="space-y-3.5">
                {office.info.map((c) => (
                  <li key={c.label} className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-md bg-secondary-100 text-primary-700 flex items-center justify-center shrink-0">
                      <i className={c.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-foreground-500">{c.label}</p>
                      <p className="text-sm text-foreground-900 leading-snug break-keep">{c.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div id="location" className="rounded-lg overflow-hidden border border-background-200 bg-background-50 h-64">
              <iframe
                title="이엔에스일렉트릭 위치 안내"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&z=16&output=embed`}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="reveal lg:col-span-3 bg-background-50 border border-background-200 rounded-lg p-5 md:p-8 min-w-0">
            {status === 'success' ? (
              <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center">
                <span className="w-14 h-14 rounded-full bg-accent-100 text-accent-700 flex items-center justify-center text-3xl mb-5">
                  <i className="ri-check-line" />
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground-950">문의가 접수되었습니다</h3>
                <p className="mt-2 text-sm text-foreground-600">담당자가 확인 후 빠르게 연락드리겠습니다.</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-5 py-2.5 rounded-md border border-foreground-300 text-sm text-foreground-800 hover:border-accent-500 hover:text-accent-600 whitespace-nowrap cursor-pointer transition-colors"
                >
                  새 문의 작성
                </button>
              </div>
            ) : (
              <form id="inquiry-form" data-readdy-form noValidate onSubmit={handleSubmit} className="box-border">
                <input
                  type="text"
                  name="company_alt"
                  className="biz-field-extra"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  readOnly
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label htmlFor="company" className="block text-[13px] font-medium text-foreground-800 mb-1.5">회사명 <span className="text-accent-600">*</span></label>
                    <input id="company" name="company" type="text" required placeholder="회사명을 입력해 주세요" className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-accent-500" />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="name" className="block text-[13px] font-medium text-foreground-800 mb-1.5">담당자명 <span className="text-accent-600">*</span></label>
                    <input id="name" name="name" type="text" required placeholder="성함을 입력해 주세요" className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-accent-500" />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="phone" className="block text-[13px] font-medium text-foreground-800 mb-1.5">연락처 <span className="text-accent-600">*</span></label>
                    <input id="phone" name="phone" type="tel" required placeholder="010-0000-0000" className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-accent-500" />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="email" className="block text-[13px] font-medium text-foreground-800 mb-1.5">이메일 <span className="text-accent-600">*</span></label>
                    <input id="email" name="email" type="email" required placeholder="name@company.com" className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-accent-500" />
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="min-w-0">
                    <label htmlFor="dept" className="block text-[13px] font-medium text-foreground-800 mb-1.5">문의 부서</label>
                    <select id="dept" name="dept" defaultValue={copy.dept} className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 focus:outline-none focus:border-accent-500 cursor-pointer">
                      {contactDepts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="product" className="block text-[13px] font-medium text-foreground-800 mb-1.5">문의 제품</label>
                    <select id="product" name="product" defaultValue={products[0].name} className="w-full box-border px-3.5 py-2.5 rounded-md border border-background-300 text-sm text-foreground-900 focus:outline-none focus:border-accent-500 cursor-pointer">
                      {products.map((p) => (
                        <option key={p.name} value={p.name}>{p.name}</option>
                      ))}
                      <option value="시공 · 유지보수">시공 · 유지보수</option>
                      <option value="기타 문의">기타 문의</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4 min-w-0">
                  <label htmlFor="message" className="block text-[13px] font-medium text-foreground-800 mb-1.5">문의 내용 <span className="text-accent-600">*</span></label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={500}
                    rows={5}
                    onChange={(e) => setCount(e.target.value.length)}
                    placeholder="현장 조건, 수량, 납기 등 궁금하신 내용을 적어 주세요 (최대 500자)"
                    className="w-full box-border px-3.5 py-3 rounded-md border border-background-300 text-sm text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-accent-500 resize-none"
                  />
                  <p className="mt-1 text-right text-[11px] text-foreground-400">{count} / 500</p>
                </div>
                {formError && (
                  <p className="mt-3 text-[13px] text-red-600 flex items-start gap-1.5">
                    <span className="w-4 h-4 flex items-center justify-center shrink-0"><i className="ri-error-warning-line" /></span>
                    {formError}
                  </p>
                )}
                <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-[11px] text-foreground-500 leading-relaxed">수집한 정보는 문의 응대 목적으로만 사용됩니다.</p>
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:py-3 rounded-md bg-accent-500 hover:bg-accent-600 disabled:opacity-60 text-background-50 text-sm font-medium whitespace-nowrap cursor-pointer transition-colors"
                  >
                    {status === 'sending' ? '전송 중...' : '문의 보내기'}
                    <span className="w-4 h-4 flex items-center justify-center"><i className="ri-send-plane-line" /></span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
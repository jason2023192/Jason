import Link from 'next/link';
import { dictionary, isLocale } from '@/lib/i18n';
import { notFound } from 'next/navigation';

const faqs = [
  { q: '收費如何計算？', a: '我們提供透明方案，按服務內容清晰列明。' },
  { q: '最快幾耐可以上工？', a: '一般 2–6 週，視乎簽證及面試安排。' },
  { q: '可否安排翻譯支援？', a: '可以，我們支援中英印尼語溝通。' }
];

export default function HomePage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const t = dictionary[params.locale];

  return (
    <>
      <section className="section-shell py-24">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">BEELITE · beelitehk.com</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-navy md:text-6xl">{t.heroTitle}</h1>
        <p className="section-subtitle">{t.heroSubtitle}</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={`/${params.locale}/employer-form`} className="rounded bg-navy px-6 py-3 text-sm font-medium text-white">
            {t.ctaPrimary}
          </Link>
          <Link href={`/${params.locale}/worker-form`} className="rounded border border-navy px-6 py-3 text-sm font-medium text-navy">
            {t.ctaSecondary}
          </Link>
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <h2 className="section-title">Trusted by Families & Helpers</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {t.trust.map((item) => (
            <div key={item} className="rounded-lg border border-line bg-mist p-6 text-slate-700">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <h2 className="section-title">{t.processTitle}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {t.process.map((step, index) => (
            <div key={step} className="rounded-lg border border-line p-6">
              <p className="text-sm text-slate-500">0{index + 1}</p>
              <p className="mt-2 text-lg font-medium text-ink">{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <h2 className="section-title">Core Services</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {['Hiring consultation', 'Profile matching', 'Visa documentation', 'Post-placement support'].map((item) => (
            <div key={item} className="rounded-lg border border-line p-6">
              <h3 className="text-xl font-medium text-navy">{item}</h3>
              <p className="mt-2 leading-7 text-slate-600">Designed for reliable placement and long-term household fit.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <h2 className="section-title">FAQ</h2>
        <div className="mt-8 space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-lg border border-line p-6">
              <p className="font-medium text-ink">{item.q}</p>
              <p className="mt-2 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell border-t border-line">
        <div className="rounded-lg bg-navy p-10 text-white">
          <h2 className="text-3xl font-semibold">Ready to start with BEELITE?</h2>
          <p className="mt-3 text-slate-200">Talk to our consultants and receive curated profiles within days.</p>
          <Link href={`/${params.locale}/contact`} className="mt-6 inline-block rounded bg-white px-6 py-3 text-sm font-semibold text-navy">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import { dictionary, Locale, locales } from '@/lib/i18n';

export function Header({ locale }: { locale: Locale }) {
  const t = dictionary[locale];

  return (
    <header className="border-b border-line bg-white/90">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link href={`/${locale}`} className="text-lg font-semibold tracking-[0.2em] text-navy">
          BEELITE
        </Link>
        <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
          <Link href={`/${locale}/about`}>{t.nav.about}</Link>
          <Link href={`/${locale}/services`}>{t.nav.services}</Link>
          <Link href={`/${locale}/faq`}>{t.nav.faq}</Link>
          <Link href={`/${locale}/contact`}>{t.nav.contact}</Link>
          <Link href={`/${locale}/worker-form`}>{t.nav.workerForm}</Link>
          <Link href={`/${locale}/employer-form`}>{t.nav.employerForm}</Link>
        </nav>
        <div className="flex gap-2">
          {locales.map((item) => (
            <Link
              key={item}
              href={`/${item}`}
              className={`rounded border px-2 py-1 text-xs uppercase ${
                item === locale ? 'border-navy bg-navy text-white' : 'border-line text-slate-600'
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="section-shell py-10 text-sm text-slate-600">
        <p className="font-semibold text-ink">BEELITE | beelitehk.com</p>
        <p className="mt-2">© {new Date().getFullYear()} BEELITE Employment Agency. All rights reserved.</p>
        <p className="mt-2">{locale.toUpperCase()} · Hong Kong</p>
      </div>
    </footer>
  );
}

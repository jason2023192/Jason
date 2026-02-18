import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { Footer, Header } from '@/components/SiteChrome';

export default function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      <Header locale={params.locale} />
      <main>{children}</main>
      <Footer locale={params.locale} />
    </div>
  );
}

import { setRequestLocale } from 'next-intl/server';
import MapPage from '@/components/MapPage';

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Enable static rendering
  setRequestLocale(locale);

  return <MapPage locale={locale} />;
}

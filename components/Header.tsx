'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';

export default function Header() {
  const t = useTranslations('app');
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = () => {
    const currentLocale = pathname.split('/')[1];
    const newLocale = currentLocale === 'en' ? 'ja' : 'en';
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="text-2xl">💧</div>
            <h1 className="text-xl font-bold text-gray-900">{t('title')}</h1>
          </div>

          <button
            onClick={switchLocale}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            {pathname.split('/')[1] === 'en' ? '日本語' : 'English'}
          </button>
        </div>
      </div>
    </header>
  );
}

'use client';

import { UserStats } from '@/types';
import { useTranslations } from 'next-intl';

interface StatsCardProps {
  stats: UserStats;
  onShare: () => void;
}

export default function StatsCard({ stats, onShare }: StatsCardProps) {
  const t = useTranslations('stats');

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6">{t('title')}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="text-3xl font-bold text-blue-600">
            {stats.totalRefills}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {t('totalRefills')}
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="text-3xl font-bold text-green-600">
            {stats.bottlesSaved}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {t('bottlesSaved')}
          </div>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="text-3xl font-bold text-purple-600">
            {stats.co2Saved.toFixed(2)} kg
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {t('co2Saved')}
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4">
          <div className="text-3xl font-bold text-orange-600">
            {stats.plasticSaved.toFixed(0)} g
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {t('plasticSaved')}
          </div>
        </div>
      </div>

      <button
        onClick={onShare}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
      >
        {t('shareImpact')}
      </button>
    </div>
  );
}

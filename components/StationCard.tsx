'use client';

import { WaterStation } from '@/types';
import { useTranslations } from 'next-intl';

interface StationCardProps {
  station: WaterStation;
  locale: string;
  onAddRefill: (stationId: string) => void;
}

export default function StationCard({ station, locale, onAddRefill }: StationCardProps) {
  const t = useTranslations('station');
  const tMap = useTranslations('map.types');

  const name = locale === 'ja' ? station.name : station.nameEn;
  const address = locale === 'ja' ? station.address : station.addressEn;
  const description = locale === 'ja' ? station.description : station.descriptionEn;

  const getDirections = () => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${station.latitude},${station.longitude}`,
      '_blank'
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-sm text-gray-600 mt-1">{tMap(station.type)}</p>
        </div>
        {station.verified && (
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
            ✓ {t('verified')}
          </span>
        )}
      </div>

      <div className="space-y-3 mb-4">
        <p className="text-sm text-gray-700">{address}</p>

        {description && (
          <p className="text-sm text-gray-600">{description}</p>
        )}

        {station.openingHours && (
          <div className="flex items-center text-sm">
            <span className="font-semibold mr-2">{t('openingHours')}:</span>
            <span className="text-gray-700">{station.openingHours}</span>
          </div>
        )}

        {station.brand && (
          <div className="flex items-center text-sm">
            <span className="font-semibold mr-2">Brand:</span>
            <span className="text-gray-700">{station.brand}</span>
          </div>
        )}

        <div className="text-sm text-gray-500">
          {station.refillCount} {t('refills')}
        </div>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => onAddRefill(station.id)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          {t('addRefill')}
        </button>

        <button
          onClick={getDirections}
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          {t('getDirections')}
        </button>
      </div>
    </div>
  );
}

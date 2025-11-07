'use client';

import { useState } from 'react';
import { FilterOptions, WaterStation } from '@/types';
import { useTranslations } from 'next-intl';

interface FilterPanelProps {
  onFilterChange: (filters: FilterOptions) => void;
}

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const t = useTranslations('map');
  const tTypes = useTranslations('map.types');

  const [filters, setFilters] = useState<FilterOptions>({
    types: [],
    verified: null,
    brands: [],
    openNow: false
  });

  const stationTypes: WaterStation['type'][] = [
    'public', 'restaurant', 'cafe', 'hotel', 'station', 'other'
  ];

  const toggleType = (type: WaterStation['type']) => {
    const newTypes = filters.types.includes(type)
      ? filters.types.filter(t => t !== type)
      : [...filters.types, type];

    const newFilters = { ...filters, types: newTypes };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4">
      <h3 className="font-semibold text-lg mb-3">{t('filter')}</h3>

      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Type</h4>
          <div className="space-y-2">
            {stationTypes.map(type => (
              <label key={type} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => toggleType(type)}
                  className="mr-2 rounded"
                />
                <span className="text-sm">{tTypes(type)}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={filters.verified === true}
              onChange={(e) => {
                const newFilters = {
                  ...filters,
                  verified: e.target.checked ? true : null
                };
                setFilters(newFilters);
                onFilterChange(newFilters);
              }}
              className="mr-2 rounded"
            />
            <span className="text-sm">Verified only</span>
          </label>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import StatsCard from '@/components/StatsCard';
import StationCard from '@/components/StationCard';
import FilterPanel from '@/components/FilterPanel';
import { waterStations } from '@/data/waterStations';
import { WaterStation, UserStats, FilterOptions } from '@/types';

// Dynamically import Map component to avoid SSR issues with Leaflet
const Map = dynamic(() => import('@/components/Map'), { ssr: false });

interface MapPageProps {
  locale: string;
}

export default function MapPage({ locale }: MapPageProps) {
  const t = useTranslations('share');

  const [selectedStation, setSelectedStation] = useState<WaterStation | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    types: [],
    verified: null,
    brands: [],
    openNow: false
  });

  // Load user stats from localStorage
  const [userStats, setUserStats] = useState<UserStats>({
    totalRefills: 0,
    bottlesSaved: 0,
    co2Saved: 0,
    plasticSaved: 0
  });

  useEffect(() => {
    const savedStats = localStorage.getItem('userStats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
  }, []);

  const saveStats = (stats: UserStats) => {
    setUserStats(stats);
    localStorage.setItem('userStats', JSON.stringify(stats));
  };

  const handleAddRefill = (stationId: string) => {
    const station = waterStations.find(s => s.id === stationId);
    if (!station) return;

    // Update station refill count (in a real app, this would be an API call)
    station.refillCount += 1;

    // Update user stats
    // Assuming 1 refill = 1 bottle saved
    // Average 500ml bottle = 25g plastic, 82g CO2 emissions
    const newStats = {
      totalRefills: userStats.totalRefills + 1,
      bottlesSaved: userStats.bottlesSaved + 1,
      co2Saved: userStats.co2Saved + 0.082,
      plasticSaved: userStats.plasticSaved + 25,
      lastRefillDate: new Date().toISOString()
    };
    saveStats(newStats);

    alert('Refill recorded! Thank you for reducing plastic waste! 🌍');
  };

  const handleShare = async () => {
    const shareText = t('text');
    const shareTitle = t('title', { bottles: userStats.bottlesSaved });
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`${shareTitle}\n${shareText}\n${shareUrl}`);
      alert(t('copied'));
    }
  };

  // Filter stations
  const filteredStations = useMemo(() => {
    return waterStations.filter(station => {
      if (filters.types.length > 0 && !filters.types.includes(station.type)) {
        return false;
      }
      if (filters.verified !== null && station.verified !== filters.verified) {
        return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left sidebar - Stats and Filters */}
          <div className="space-y-6">
            <StatsCard stats={userStats} onShare={handleShare} />
            <FilterPanel onFilterChange={setFilters} />
          </div>

          {/* Center - Map */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ height: '600px' }}>
              <Map
                stations={filteredStations}
                onStationClick={setSelectedStation}
                locale={locale}
              />
            </div>

            {/* Selected Station Details */}
            {selectedStation && (
              <StationCard
                station={selectedStation}
                locale={locale}
                onAddRefill={handleAddRefill}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

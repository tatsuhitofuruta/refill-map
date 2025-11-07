'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { WaterStation } from '@/types';

// Fix for default marker icon in Leaflet with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface MapProps {
  stations: WaterStation[];
  center?: [number, number];
  zoom?: number;
  onStationClick?: (station: WaterStation) => void;
  locale: string;
}

export default function Map({
  stations,
  center = [35.6812, 139.7671], // Tokyo Station
  zoom = 12,
  onStationClick,
  locale
}: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView(center, zoom);
    mapRef.current = map;

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center, zoom]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear existing markers
    mapRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapRef.current?.removeLayer(layer);
      }
    });

    // Create custom icon based on station type
    const getIcon = (type: WaterStation['type']) => {
      const colors: Record<WaterStation['type'], string> = {
        public: '#1890ff',
        restaurant: '#52c41a',
        cafe: '#fa8c16',
        hotel: '#722ed1',
        station: '#eb2f96',
        other: '#8c8c8c'
      };

      return L.divIcon({
        className: 'water-marker',
        html: `<div style="background-color: ${colors[type]}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
    };

    // Add markers for each station
    stations.forEach((station) => {
      const marker = L.marker([station.latitude, station.longitude], {
        icon: getIcon(station.type)
      });

      const name = locale === 'ja' ? station.name : station.nameEn;
      const address = locale === 'ja' ? station.address : station.addressEn;
      const description = locale === 'ja' ? station.description : station.descriptionEn;

      marker.bindPopup(`
        <div class="p-3 min-w-[200px]">
          <h3 class="font-bold text-lg mb-1">${name}</h3>
          ${station.verified ? '<span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">✓ Verified</span>' : ''}
          <p class="text-sm text-gray-600 mt-2">${address}</p>
          ${description ? `<p class="text-sm mt-2">${description}</p>` : ''}
          <p class="text-xs text-gray-500 mt-2">Refills: ${station.refillCount}</p>
        </div>
      `);

      marker.on('click', () => {
        if (onStationClick) {
          onStationClick(station);
        }
      });

      marker.addTo(mapRef.current!);
    });
  }, [stations, onStationClick, locale]);

  return (
    <div
      ref={mapContainerRef}
      className="w-full h-full"
      style={{ minHeight: '400px' }}
    />
  );
}
